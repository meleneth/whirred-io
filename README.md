# whirred.io blog

VitePress blog setup with Tailwind CSS, dark mode default, Mermaid diagrams, and Shiki code highlighting.

## Local development

```bash
npm install
npm run docs:dev
```

## Build static site

```bash
npm run docs:build
npm run docs:preview
```

## Docker build and run

```bash
npm run docker:build
npm run docker:run
```

Then open http://localhost:8080.

## Devastation deployment

A push to the protected default branch on Devastation GitLab builds the
Dockerfile on the `devastation` runner, pushes an image tagged with the commit
SHA, and rolls out that image by digest to `default/whirred`. The job checks
the home page and project catalog over HTTPS after the rollout.

The runner uses two protected project variables. `WHIRRED_CA_CERT` is a file
variable containing the Devastation root CA for the npm cache and image
registry. After a Devastation CA rotation, refresh it with the current root
certificate from `/usr/local/share/ca-certificates/devastation-root-ca.crt` on
the Devastation host. `WHIRRED_KUBECONFIG_B64` is a masked variable containing a
single-line base64 kubeconfig for
`https://devastation-control-plane:6443`. The kubeconfig uses the cluster CA
and the `default/whirred-ci` service account from
`deploy/whirred-ci-rbac.yaml`. To rotate the credential, recreate the
`whirred-ci-gitlab` Secret and update the protected kubeconfig variable.

The cluster's Terraform configuration still specifies the original untagged
image. If Terraform reapplies that image, rerun the deployment for the desired
GitLab revision.

## Devcontainer

Open this folder in VS Code and run "Dev Containers: Reopen in Container".
The container installs dependencies on create and forwards port 5173 for VitePress.

## Editorial workflow

Public availability is independent of editorial approval. Documentation pages default to Draft, including pages without frontmatter. Only the following explicit page metadata grants Published status:

```yaml
---
editorialStatus: published
---
```

Do not set this during automated content updates. Editorial approval is a separate human decision. Project implementation status is independent of editorial status.

Before deployment, run `npm run docs:check` and preview the generated site. This runs a dependency-free check of explicit editorial status values and literal local navigation targets, followed by VitePress's build-time dead-link checks. It does not verify external links, fragment anchors, rendered layout or arbitrary YAML syntax. Check local search, article navigation, project links, Mermaid diagrams, and Draft/Published badges during client-side navigation.

Run `npm run docs:editorial` to list Markdown files and their editorial status without building the site. The checker also detects drift between article/project indexes and literal navigation entries. Index and sidebar descriptions remain independently authored; route parity is the invariant.
