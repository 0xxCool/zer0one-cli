# ZER0ONE CLI: submit Blender render jobs from the terminal

`zer0one` uploads a `.blend` and starts a render job on [ZER0ONE Lab](https://zer0onelab.com/), a cloud render service on dedicated GPUs. It also starts your Cloud Workstation. Built by [ZER0ONE](https://zer0one.codes/).

## Install

Requires Node.js 20 or newer.

1. Download `zer0one-cli-<version>.tgz` from [Releases](https://github.com/0xxCool/zer0one-cli/releases).
2. Install it globally:

```bash
npm install -g ./zer0one-cli-0.2.1.tgz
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
| `zer0one workstation open [--tier <tier>]` | Starts your Cloud Workstation, or reports the one already running |
| `zer0one workstation term` | Shows where to stop your workstation (stopping from the CLI is not supported yet) |

### `render` options

| Option | Default | Meaning |
|---|---|---|
| `--tier` | `a4000` | GPU: `a4000` (RTX A4000), `4090` (RTX 4090), `a6000` (RTX A6000), `h100` (H100 PCIe) |
| `--frames` | `1-1` | Frame range `N-M`, starting at 1 or later |
| `--resolution` | `1920x1080` | Output resolution |
| `--engine` | `cycles` | `cycles` or `eevee` |
| `--samples` | `128` | Render samples |
| `--output-format` | `png` | `png`, `exr` or `jpg` image sequence |
| `--max-budget` | `5` | Cost limit in USD sent with the job |
| `--wait` | off | Waits until the job finishes and prints its state |

Example:

```bash
zer0one render scene.blend --frames 1-240 --tier a4000 --wait
```

The CLI prints the cost estimate and a link to the job page. Finished frames are downloaded from the job page; the CLI does not download them.

Prices per GPU tier are listed on [zer0onelab.com](https://zer0onelab.com/en#pricing). Render jobs currently run on Blender 4.2.3.

## Related

- [ZER0ONE Lab Blender add-on](https://github.com/0xxCool/zer0one-blender-addon): the same job submission from a panel inside Blender.
- [The cheapest GPU for Blender renders isn't the fastest](https://zer0one.codes/en/insights/rtx-a4000-cost-optimal-blender-cloud): A4000 cost-per-frame benchmark.

## About

Built by [Michael Jajagin](https://www.linkedin.com/in/zer0one) at [ZER0ONE](https://zer0one.codes/), a senior software engineering studio in Odžaci, Serbia. Released under the [MIT License](LICENSE). Bugs and requests: [open an issue](https://github.com/0xxCool/zer0one-cli/issues).

## Changelog

- **0.2.1:** `workstation term` no longer calls the start endpoint (it could start a new workstation by accident); `workstation open` recognises an already running workstation; `--output-format` limited to png, exr and jpg; corrected help texts and links.
- **0.2.0:** Render submission with upload, `--wait` polling, workstation start.
