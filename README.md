# ZER0ONE CLI: submit Blender render jobs from the terminal

`zer0one` uploads a `.blend`, starts a render job on [ZER0ONE Lab](https://zer0onelab.com/), a cloud render service on dedicated GPUs, and downloads the finished frames. It also starts and stops your Cloud Workstation. Built by [ZER0ONE](https://zer0one.codes/).

## Install

Requires Node.js 20 or newer.

1. Download `zer0one-cli-<version>.tgz` from [Releases](https://github.com/0xxCool/zer0one-cli/releases).
2. Install it globally:

```bash
npm install -g ./zer0one-cli-0.3.0.tgz
zer0one login --api-key zo_live_…
zer0one whoami
```

You create API keys in your account at [app.zer0onelab.com](https://app.zer0onelab.com/en/account).

## Commands

| Command | What it does |
|---|---|
| `zer0one login [--api-key <key>] [--base-url <url>]` | Saves the API key (in `~/.config/zer0one/cli.json`, mode 600) |
| `zer0one whoami` | Checks that the saved key works |
| `zer0one render <file.blend> [options]` | Uploads the file and queues a render job |
| `zer0one status <jobId>` | Shows state, frames, estimate and charged amount |
| `zer0one download <jobId> [--out <dir>]` | Downloads the output files (default `./<jobId>`) |
| `zer0one cancel <jobId>` | Cancels a queued or running job |
| `zer0one workstation open [--tier <tier>]` | Starts your Cloud Workstation, or reports the one already running |
| `zer0one workstation status` | Lists your workstations |
| `zer0one workstation term` | Terminates your workstation |

### `render` options

| Option | Default | Meaning |
|---|---|---|
| `--tier` | `a4000` | GPU: `a4000` (RTX A4000), `4090` (RTX 4090), `a6000` (RTX A6000), `h100` (H100 PCIe) |
| `--frames` | `1-1` | Frame range `N-M`, starting at 1 or later |
| `--resolution` | `1920x1080` | Output resolution |
| `--engine` | `cycles` | `cycles` or `eevee` |
| `--samples` | `128` | Render samples |
| `--output-format` | `png` | `png` (16-bit), `jpg`, `exr` (multilayer with passes) image sequence, or `mp4_h264` (PNG frames + H.264 video at the scene's frame rate) |
| `--eea-only` | off | Render only in data centres in the European Economic Area (Pro). Without it, EEA data centres are tried first anyway; the job page shows where it ran |
| `--max-budget` | `5` | Cost limit in USD; a job whose estimate is higher is rejected, and it never costs more than this |
| `--wait` | off | Waits until the job finishes, then downloads the outputs |
| `--out` | `./<jobId>` | Download directory for `--wait` |

Example:

```bash
zer0one render scene.blend --frames 1-240 --tier a4000 --wait
```

The CLI prints the cost estimate before the upload. Jobs need enough credit on your account; you are charged per second of GPU time after the job finishes (failed jobs are free). Prices per GPU tier are listed on [zer0onelab.com](https://zer0onelab.com/en#pricing). Render jobs currently run on Blender 4.2.3.

## Related

- [ZER0ONE Lab Blender add-on](https://github.com/0xxCool/zer0one-blender-addon): the same job submission from a panel inside Blender.
- [The cheapest GPU for Blender renders isn't the fastest](https://zer0one.codes/en/insights/rtx-a4000-cost-optimal-blender-cloud): A4000 cost-per-frame benchmark.

## About

Built by [Michael Jajagin](https://www.linkedin.com/in/zer0one) at [ZER0ONE](https://zer0one.codes/), a senior software engineering studio in Odžaci, Serbia. Released under the [MIT License](LICENSE). Bugs and requests: [open an issue](https://github.com/0xxCool/zer0one-cli/issues).

## Changelog

- **0.3.0:** `status`, `download`, `cancel`, `workstation status`; `render --wait` downloads the outputs; `workstation term` terminates via the API; readable messages for missing credit and budget.
- **0.4.0:** `--eea-only` (Pro); `--output-format mp4_h264`; clearer messages for Pro-only options.
- **0.2.1:** `workstation term` no longer calls the start endpoint (it could start a new workstation by accident); `workstation open` recognises an already running workstation; `--output-format` limited to png, exr and jpg; corrected help texts and links.
- **0.2.0:** Render submission with upload, `--wait` polling, workstation start.
