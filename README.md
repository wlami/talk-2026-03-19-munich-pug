# 3 Ways to Break Up with Terraform

**(and Have AI Write the Goodbye Letter)**

A talk by [Wladi Mitzel](https://www.linkedin.com/in/wladislaw-mitzel/), Solutions Architect at Pulumi.

Presented at the Munich Pulumi User Group, March 19, 2026 - BMW Research Center.

https://github.com/user-attachments/assets/slide-01-preview

https://github.com/wlami/talk-2026-03-19-munich-pug/raw/publish/public/videos/transitions/slide-01.mp4

## What's inside

An Astro-based slide deck covering three ways your Terraform investment stays portable when moving to Pulumi:

1. **Reuse** - `pulumi package add` brings any TF provider or module into Pulumi with full type safety
2. **Migrate** - NEO and Claude Code convert your code and state with zero diffs
3. **Coexist** - ESC Terraform State Provider, Terraform State Backend, and HCL as a Pulumi language

The slides feature a pixel art storyline ("The Breakup Arc") running as animated video backgrounds - a 16-bit RPG love triangle between a developer, a rusty Terraform golem, and a very cool platypus on a motorcycle.

## Running locally

```sh
pnpm install
pnpm dev
```

Open [localhost:4321/slides/01](http://localhost:4321/slides/01) to start the presentation.

## Controls

| Key | Action |
|-----|--------|
| Arrow Right / Space | Next slide (or reveal next item) |
| Arrow Left | Previous slide |
| F | Toggle fullscreen |
| P | Open presenter mode |

## Built with

- [Astro](https://astro.build) with View Transitions API
- [Veo 3.1](https://deepmind.google/technologies/veo/) for pixel art video transitions
- [Claude Code](https://claude.ai/code) for slide design and implementation

## Links

- [Any TF Provider in Pulumi](https://www.pulumi.com/blog/any-terraform-provider/)
- [Direct TF Modules](https://www.pulumi.com/blog/announcing-direct-tf-modules/)
- [NEO Migration](https://www.pulumi.com/blog/neo-migration/)
- [ESC TF State Provider](https://www.pulumi.com/blog/esc-terraform-state-provider/)
- [Terraform State Backend](https://www.pulumi.com/blog/terraform-state-backend-pulumi-cloud/)
- [HCL as Pulumi Language](https://www.pulumi.com/blog/all-iac-including-terraform-and-hcl/)
