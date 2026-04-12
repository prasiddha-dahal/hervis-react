export const posts = [
  {
    id: "arch",
    title: "Architecture of Hervis — the plugin runtime and event bus",
    content: `Hervis is built around a Go core that acts as the central nervous system. Each plugin — vision, voice, macro — runs as an independent gRPC server in its own process. The Go core connects to each plugin as a client, streams data to them, and receives processed results back.
The plugin manager in the Go core handles discovery, connection, and hot-swapping of plugins. If the vision plugin crashes or is updated, the core reconnects without restarting the entire system. Each plugin implements the same PluginService proto interface — meaning plugins can be written in any language as long as they speak gRPC.
The event bus sits inside the Go core. When the vision plugin returns a FIST gesture event, the event bus matches it to a registered action handler and dispatches the OS command — in this case moving the active window via hyprctl. The bus is asynchronous — multiple plugins can emit events simultaneously without blocking each other.
The IPC core uses bidirectional gRPC streaming. The Go core opens a Stream RPC to each plugin, sends input data continuously, and receives processed events back on the same connection.`,
  },

 {
    id: "vision",
    title: "Vision Model Interface — connecting camera input to gesture handlers",
    content: `The vision plugin is written in Python and runs as a standalone gRPC server on port 50051. The Go core connects to it as a client, streams JPEG frames from the camera, and receives gesture events back in real time.

## How it works

Step 1 — Go core captures a frame from the camera and compresses it to JPEG bytes.

Step 2 — Go core sends the JPEG bytes to the vision plugin via bidirectional gRPC streaming as DATA_TYPE_CAMERA payload.

Step 3 — Vision plugin receives the bytes and decodes them back into a raw frame using OpenCV.

Step 4 — The frame is passed to MediaPipe HandLandmarker — a lightweight neural network loaded from hand_landmarker.task. It outputs 21 normalized landmark points per hand, representing every joint from wrist to fingertip.

Step 5 — detect_gesture() reads those 21 points using pure geometry. No additional AI needed here — just coordinate comparisons.

Step 6 — If a valid gesture is detected and cooldown has passed, the plugin builds a JSON event and streams it back to the Go core as DATA_TYPE_JSON payload.

Step 7 — Go core receives the event, reads the gesture string and meta, and dispatches the OS action via hyprctl.

## Gesture Map

FIST
Hand shape: all four fingers curled down
Action: drag active window in the direction of palm movement
Cooldown: 0.016s (~60 updates per second for smooth dragging)
Meta: direction — r, l, u, d

POINT_LEFT
Hand shape: only index finger extended, pointing left
Action: switch to previous workspace
Cooldown: 1.5s
Meta: none

POINT_RIGHT
Hand shape: only index finger extended, pointing right
Action: switch to next workspace
Cooldown: 1.5s
Meta: none

V_SIGN
Hand shape: index and middle finger extended, rest curled
Action: take a photo, saved to Pictures/GesturesImages
Cooldown: 1.5s, only fires once per gesture hold
Meta: photo_path — full path to saved image

OPEN_HAND
Hand shape: all five fingers extended
Action: launch configured application
Cooldown: 1.5s, only fires once per gesture hold
Meta: app — application identifier

## JSON event format

Every gesture event sent to the Go core looks like this:

\`\`\`
{
  "gesture"    : "FIST",
  "hand_count" : 1,
  "confidence" : 0.0,
  "palm"       : { "x": 0.45, "y": 0.32 },
  "timestamp"  : 1720000000.123,
  "meta"       : { "direction": "r" }
}
\`\`\`

palm.x and palm.y are normalized coordinates — 0 is left/top edge, 1 is right/bottom edge of the frame. The Go core uses these for any position-dependent actions.

## State management

Four state variables persist across frames inside the Stream RPC:

prev_palm — previous palm position, used to calculate FIST movement direction and distance.
prev_gesture — previous gesture string, prevents V_SIGN and OPEN_HAND firing repeatedly while held.
last_trigger_time — timestamp of last discrete gesture, enforces 1.5s cooldown.
last_move_time — timestamp of last FIST move update, enforces 0.016s move cooldown.`,
  }, 

  {
    id: "context",
    title: "Developing the Context System — how Hervis tracks what you're doing",
    content: `Context awareness in Hervis means the system knows what you are doing without you telling it. It monitors the active window, current workspace, open applications, and time of day — building a lightweight model of your current intent.
On Wayland with Hyprland, context is gathered through hyprctl queries. The context engine polls workspace state, active window class, and focus events at regular intervals. This data is stored in the memory store and made available to all plugins via the event bus.
The overlay UI reads from the context engine to decide what to show. If you have been idle for 30 seconds, it surfaces a prompt. If you switch to a browser, it can suggest relevant actions. The goal is an interface that feels ambient — present when useful, invisible when not.`,
  },

  {
    id: "voice",
    title: "Voice Model Interface — ambient wake and voice recognition pipeline",
    content: `The voice layer uses a two-stage model strategy to balance performance and accuracy. A tiny always-on wake word detector runs continuously at near-zero CPU cost. When it detects the wake phrase, it activates a larger local Whisper model for full natural language processing.
The voice plugin, like the vision plugin, implements the PluginService gRPC interface and runs as a gRPC server. The Go core connects to it as a client and streams voice chunks as DATA_TYPE_MICROPHONE payloads. The plugin processes them and streams transcribed text or intent events back.
This design keeps idle CPU usage minimal — critical for a system meant to run continuously in the background on a ThinkPad T14.`,
  },

  {
    id: "structure",
    title: "File Structure — how the project is organized across Go and Python",
    content: `Hervis is split into two main parts — the Go core and the plugins directory.
The Go core lives in core/ and contains the plugin manager, event bus, IPC core, context engine, and render engine. The proto contract lives in proto/plugin.proto — this is the single source of truth for how the core and plugins communicate. Generated Go stubs live in gen/go/.
The plugins directory contains one folder per plugin. Each plugin is a self-contained gRPC server with its own dependencies, virtual environment, and generated stubs.
The vision plugin at plugins/vision/ contains hand_gesture.py — pure detection logic that accepts JPEG bytes and returns gesture dicts — and server.py — the gRPC server that implements PluginService, receives frames from the Go core, and streams gesture events back. Generated Python stubs live in gen/python/ and the MediaPipe model file hand_landmarker.task sits at the root of the plugin folder.
The proto file is shared — both the Go core and each plugin generate their stubs from the same plugin.proto. This ensures the contract is always in sync across languages.

\`\`\`
assistant/
├── core/
│   ├── plugin_manager.go
│   ├── event_bus.go
│   ├── ipc_core.go
│   ├── context_engine.go
│   └── render_engine.go
├── proto/
│   └── plugin.proto
├── gen/
│   └── go/
│       └── plugin/v1/
├── plugins/
│   └── vision/
│       ├── hand_gesture.py
│       ├── server.py
│       ├── hand_landmarker.task
│       ├── requirements.txt
│       └── gen/
│           └── python/
│               ├── plugin_pb2.py
│               └── plugin_pb2_grpc.py
└── go.mod
\`\`\``,
  },
];