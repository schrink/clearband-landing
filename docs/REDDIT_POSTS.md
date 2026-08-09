# ClearBand AI - Reddit posts (English, authentic ham-to-ham tone)

## Post 1: r/amateurradio

**Title:** Has anyone tried running a custom noise filter locally on their shack PC?

I've been fighting urban QRM on 160m and 80m for years. Tried hardware DSP boxes, tried software, nothing really cut through the way I wanted. So I spent the last year building and training my own noise suppression model specifically for HF voice.

The difference from generic solutions is that this model actually knows what SSB audio sounds like -- it was trained on real band conditions, not just clean studio speech. It cleans up the signal before it hits your logging software or ears.

I run it as a desktop app on my shack PC now and it's been solid across a few contests and POTA activations. The ear fatigue difference after a long session is night and day.

I'm curious if anyone else has experimented with training custom models for RF audio. Not looking to sell anything here -- just genuinely wondering if this is a common approach or if most people stick with hardware solutions.

73 de YU4VLR

---

## Post 2: r/HamRadio

**Title:** Local offline speech transcription for catching callsigns -- anyone done this?

Something I built for myself that turned out surprisingly useful: an offline speech-to-text that listens to my radio audio and transcribes callsigns in real time. Completely offline, nothing leaves my PC.

The use case: during a busy SSB contest or DX pileup, having a sidebar with the last few transcribed calls is genuinely helpful. Combined it with the noise filter I built and now it's part of my daily shack setup.

Question for the group: has anyone tried local speech transcription for live operating? I know some use it for logging after the fact, but I'm curious about the "live operator aid" angle. Does it help or distract you?

I wrapped it into a little desktop app (ClearBand AI if anyone's curious, it's got a free trial) but the transcription idea is simple enough to DIY. Happy to chat about what worked and what didn't.

73 YU4VLR

---

## Post 3: r/RTLSDR

**Title:** Tried custom noise suppression with an RTL-SDR -- surprisingly usable

Piped my RTL-SDR Blog V4 through a custom trained noise filter I built and was genuinely surprised at how well it cleaned up noisy HF signals. The model was trained specifically on HF band conditions, not generic audio, which I think is why it handles things like static crashes and heterodyne squeals better than off-the-shelf solutions.

Setup is just: RTL-SDR -> SDR# -> Virtual Audio Cable -> the filter app -> speakers/headphones. Nothing complicated.

Curious if other SDR folks have tried training domain-specific noise models for their setups. The generic speech denoisers never quite worked for me on HF, but once I trained on actual band recordings the difference was dramatic. Would love to hear if anyone else has gone down this rabbit hole.

73 de YU4VLR