const devopsKnowledge = {
  chapters: [
    'Linux & Host Fundamentals',
    'Version Control & Collaboration',
    'Containers',
    'CI/CD',
    'Orchestration (Kubernetes Core)',
    'Infrastructure as Code',
    'Observability & Reliability',
    'Security, Cloud & Operations'
  ],
  topics: [
    // 01. Linux & Host Fundamentals
    {
      topic_id: 'do-linux-processes-systemd',
      chapter: 'Linux & Host Fundamentals',
      title: 'Processes & systemd',
      level: 'Beginner',
      summary: 'See how Linux starts, supervises, and restarts long-running services with processes and unit files.',
      points: [
        'Every running program is a process with a PID, owner, and open file descriptors.',
        'systemd starts units at boot, restarts failed services, and collects their standard output.',
        'systemctl status and journalctl show whether a service is healthy before you touch the app itself.'
      ],
      example: 'systemctl status nginx → active (running)',
      next_step_action: 'On a Linux host, run systemctl list-units --type=service and inspect one unit with systemctl status and journalctl -u.'
    },
    {
      topic_id: 'do-linux-fs-permissions',
      chapter: 'Linux & Host Fundamentals',
      title: 'Filesystem & Permissions',
      level: 'Beginner',
      summary: 'Control who can read, write, or execute files so deploy users and app processes stay least-privileged.',
      points: [
        'Paths, mounts, and disk free space decide where logs, binaries, and data can live.',
        'Owner, group, and mode bits (rwx) gate access; wrong modes break deploys or open security holes.',
        'Dedicated service users and careful ownership keep application processes from writing system paths.'
      ],
      example: 'chown app:app /var/lib/myapp && chmod 750 /var/lib/myapp',
      next_step_action: 'Create a directory owned by a non-root user and verify another user cannot write into it.'
    },
    {
      topic_id: 'do-linux-networking',
      chapter: 'Linux & Host Fundamentals',
      title: 'Host Networking Stack',
      level: 'Beginner',
      summary: 'Trace how a request leaves a host through DNS, TCP, ports, and firewall rules.',
      points: [
        'DNS turns a hostname into an IP before any TCP handshake starts.',
        'A listening port binds a process; clients connect to that IP:port pair.',
        'Firewall and routing rules can drop traffic even when the process is healthy.'
      ],
      example: 'dig api.example.com → ss -lntp → curl -v',
      next_step_action: 'Use ss -lntp (or netstat) to find which process owns a listening port, then curl it locally.'
    },
    {
      topic_id: 'do-linux-logs-journal',
      chapter: 'Linux & Host Fundamentals',
      title: 'Logs & the Journal',
      level: 'Beginner',
      summary: 'Find what failed by reading application logs and the systemd journal with clear time windows.',
      points: [
        'Apps write structured or plain logs; the OS journal captures service stdout/stderr and kernel events.',
        'Filter by unit and time so you inspect the incident window instead of an entire disk of text.',
        'Retention and rotation keep disks from filling while preserving enough history for postmortems.'
      ],
      example: 'journalctl -u api.service --since "10 min ago"',
      next_step_action: 'Reproduce a failed start, then capture the matching journal slice and one application log file for that window.'
    },

    // 02. Version Control & Collaboration
    {
      topic_id: 'do-git-history',
      chapter: 'Version Control & Collaboration',
      title: 'Git as Delivery History',
      level: 'Beginner',
      summary: 'Treat Git as the auditable timeline of what shipped, who changed it, and how to roll back.',
      points: [
        'Commits are immutable snapshots; tags and SHAs name exact versions for builds and rollbacks.',
        'Blame, log, and bisect connect production behavior to a specific change.',
        'A deploy without a Git identity is hard to reproduce or reverse safely.'
      ],
      example: 'git rev-parse HEAD → build artifact tagged with that SHA',
      next_step_action: 'Pick a recent change, find its commit SHA, and list the files it touched with git show --stat.'
    },
    {
      topic_id: 'do-git-branching-prs',
      chapter: 'Version Control & Collaboration',
      title: 'Branching & Pull Requests',
      level: 'Beginner',
      summary: 'Move changes through review before they become the shared mainline that pipelines deploy.',
      points: [
        'Short-lived branches isolate work; main (or trunk) stays releasable.',
        'Pull requests collect review, CI status, and discussion before merge.',
        'Protected branches and required checks stop broken or unreviewed code from shipping.'
      ],
      example: 'feature/* → PR + CI green → merge to main',
      next_step_action: 'Open a small PR against a protected branch and list which status checks must pass before merge.'
    },
    {
      topic_id: 'do-git-secrets',
      chapter: 'Version Control & Collaboration',
      title: 'Secrets Never Belong in Git',
      level: 'Beginner',
      summary: 'Keep credentials out of repositories and inject them at runtime from a secret store.',
      points: [
        'Tokens, keys, and passwords in history remain recoverable even after a later delete commit.',
        '.gitignore and secret scanning reduce accidents; rotation cleans up leaks that still happen.',
        'CI and hosts should pull secrets from a vault or platform secret API, not from committed files.'
      ],
      example: 'export DB_URL from vault → process env (never commit .env with real secrets)',
      next_step_action: 'Scan a sample repo for credential patterns and replace any real secret with a vault or CI variable reference.'
    },

    // 03. Containers
    {
      topic_id: 'do-containers-images',
      chapter: 'Containers',
      title: 'Images vs Containers',
      level: 'Beginner',
      summary: 'Separate the immutable package (image) from the running instance (container) that uses it.',
      points: [
        'An image is a layered filesystem snapshot plus a default command.',
        'A container is a running (or stopped) instance of an image with its own writable layer.',
        'Rebuild the image to change the package; restart or recreate containers to run a new version.'
      ],
      example: 'image:api:1.4.2 → container api-prod-7',
      next_step_action: 'Build a tiny image, run it, then compare docker image ls with docker ps -a.'
    },
    {
      topic_id: 'do-containers-layers-registries',
      chapter: 'Containers',
      title: 'Layers, Tags & Registries',
      level: 'Beginner',
      summary: 'Understand how image layers cache builds and how registries store tagged artifacts for deploy.',
      points: [
        'Each Dockerfile instruction usually adds a layer; unchanged layers reuse cache and speed builds.',
        'Tags like :1.4.2 name versions; :latest is a moving label and a weak production pin.',
        'CI pushes images to a registry; clusters pull by digest or immutable tag.'
      ],
      example: 'docker push registry.example/api:1.4.2',
      next_step_action: 'Tag an image with a version and a digest-friendly tag, push it to a registry, and pull it on another machine.'
    },
    {
      topic_id: 'do-containers-volumes-net',
      chapter: 'Containers',
      title: 'Volumes & Container Networking',
      level: 'Intermediate',
      summary: 'Persist data outside the container filesystem and connect services on a shared network.',
      points: [
        'The container writable layer is ephemeral; volumes keep databases and uploads across restarts.',
        'Bridge networks give containers DNS names so apps talk by service name, not brittle IPs.',
        'Published ports map host ports to container ports for local access and debugging.'
      ],
      example: 'volume db-data → service db:5432 on network app-net',
      next_step_action: 'Run a database container with a named volume, restart it, and confirm data survived.'
    },
    {
      topic_id: 'do-containers-compose',
      chapter: 'Containers',
      title: 'Compose for Local Multi-Service Stacks',
      level: 'Intermediate',
      summary: 'Declare app, database, and cache together so one command brings a local stack up or down.',
      points: [
        'Compose files list services, networks, volumes, and environment in one readable place.',
        'docker compose up builds dependencies in order and attaches them to a shared network.',
        'Local Compose is for development and demos; production usually moves to an orchestrator.'
      ],
      example: 'docker compose up → api + db + redis',
      next_step_action: 'Write a two-service Compose file. For a FastAPI hello path on Compose, continue in Platform Engineering → Docker Compose FastAPI hello app.'
    },

    // 04. CI/CD
    {
      topic_id: 'do-cicd-pipeline-stages',
      chapter: 'CI/CD',
      title: 'What a Pipeline Does',
      level: 'Beginner',
      summary: 'Break delivery into ordered stages so every change is built, checked, and packaged the same way.',
      points: [
        'CI reacts to commits and pull requests; CD promotes verified artifacts toward production.',
        'Typical stages: checkout → build → test → scan → publish artifact.',
        'Failing early keeps broken changes off shared environments.'
      ],
      example: 'commit → lint → unit → build image → push',
      next_step_action: 'Map your team’s pipeline stages on paper and mark which ones are required to merge.'
    },
    {
      topic_id: 'do-cicd-build-promote',
      chapter: 'CI/CD',
      title: 'Build Once, Promote the Artifact',
      level: 'Intermediate',
      summary: 'Create one immutable artifact and move that same binary or image through environments.',
      points: [
        'Rebuilding separately for staging and production invites “works in CI, different in prod” drift.',
        'Promote by digest or immutable tag so every environment runs the tested bits.',
        'Metadata (git SHA, build id) on the artifact ties runtime behavior back to source.'
      ],
      example: 'build api@sha256:abc → deploy that digest to staging, then prod',
      next_step_action: 'Trace one production release back to its artifact digest and originating git SHA.'
    },
    {
      topic_id: 'do-cicd-environments',
      chapter: 'CI/CD',
      title: 'Environments & Promotion Gates',
      level: 'Intermediate',
      summary: 'Separate dev, staging, and production with explicit checks before traffic moves forward.',
      points: [
        'Environments differ in data sensitivity, scale, and who may approve changes.',
        'Gates can require tests, manual approval, change windows, or smoke checks.',
        'Configuration differs per environment; the artifact should stay the same.'
      ],
      example: 'dev (auto) → staging (tests) → prod (approval + smoke)',
      next_step_action: 'Document the promotion rules from staging to production for one service, including who approves.'
    },
    {
      topic_id: 'do-cicd-canary-rollback',
      chapter: 'CI/CD',
      title: 'Canaries, Rollbacks & Recovery',
      level: 'Intermediate',
      summary: 'Expose a new version to a small slice of traffic and reverse quickly when health signals worsen.',
      points: [
        'A canary compares error rate and latency against the steady version before full rollout.',
        'Rollback returns traffic to the last known-good artifact without a heroic hotfix under pressure.',
        'Practice the rollback path in staging so the runbook is muscle memory.'
      ],
      example: '10% canary → metrics OK → 100% · else restore previous',
      next_step_action: 'Write a three-step rollback checklist for one service and time how long each step takes in a drill.'
    },

    // 05. Orchestration (Kubernetes Core)
    {
      topic_id: 'do-k8s-why-orchestrate',
      chapter: 'Orchestration (Kubernetes Core)',
      title: 'Why Orchestrators Exist',
      level: 'Beginner',
      summary: 'See what a cluster control plane adds beyond running containers on a single host.',
      points: [
        'Orchestrators schedule containers across nodes, restart failures, and expose stable service names.',
        'Desired state APIs let you declare “3 replicas of api” instead of SSHing to machines.',
        'You trade local simplicity for APIs, networking, and operational surface area.'
      ],
      example: 'declare replicas: 3 → scheduler places Pods on nodes',
      next_step_action: 'List the problems Compose cannot solve alone at multi-node scale (placement, healing, rolling updates).'
    },
    {
      topic_id: 'do-k8s-primitives-platform',
      chapter: 'Orchestration (Kubernetes Core)',
      title: 'Pods, Deployments & Services → Platform',
      level: 'Beginner',
      summary: 'These three primitives are taught hands-on in Platform Engineering—use that course instead of repeating them here.',
      points: [
        'A Pod is the smallest schedulable unit; a Deployment rolls out and heals Pod replicas; a Service gives a stable endpoint.',
        'Platform Engineering lesson “Pod, Deployment, Service mental model” walks the same idea with exercises.',
        'Return here afterward for ConfigMaps, Ingress, probes, and resource requests that round out day-one DevOps Kubernetes.'
      ],
      example: 'Open Platform Engineering → Pod, Deployment, Service mental model',
      next_step_action: 'Complete the Platform Engineering lesson on Pod, Deployment, and Service, then continue with ConfigMaps & Secrets in this course.'
    },
    {
      topic_id: 'do-k8s-config-secrets',
      chapter: 'Orchestration (Kubernetes Core)',
      title: 'ConfigMaps, Secrets & Drift',
      level: 'Intermediate',
      summary: 'Inject configuration and credentials into Pods without baking them into images.',
      points: [
        'ConfigMaps hold non-sensitive settings; Secrets hold credentials (still encode carefully and restrict access).',
        'Mounting or env-injecting config lets one image run in many environments.',
        'Changing live config without a rollout plan causes drift between clusters and Git.'
      ],
      example: 'envFrom: configMapRef + secretRef',
      next_step_action: 'Sketch how one app would receive DB_HOST from a ConfigMap and DB_PASSWORD from a Secret.'
    },
    {
      topic_id: 'do-k8s-probes-ingress',
      chapter: 'Orchestration (Kubernetes Core)',
      title: 'Probes, Exposure & Ingress',
      level: 'Intermediate',
      summary: 'Keep only healthy Pods in rotation and bring external HTTP traffic in through Ingress.',
      points: [
        'Liveness and readiness probes tell Kubernetes when to restart or when to send traffic.',
        'Services select Pods; Ingress (or a gateway) maps hostnames and paths to those Services.',
        'Wrong probes cause flapping restarts or send users to Pods that are still warming up.'
      ],
      example: 'readinessProbe httpGet /healthz → Ingress host api.example.com',
      next_step_action: 'Design a readiness probe path and an Ingress rule for one HTTP API (on paper or in a manifest draft).'
    },
    {
      topic_id: 'do-k8s-resources',
      chapter: 'Orchestration (Kubernetes Core)',
      title: 'Requests, Limits & Basic Scheduling',
      level: 'Intermediate',
      summary: 'Tell the scheduler how much CPU and memory each Pod needs so neighbors do not starve each other.',
      points: [
        'Requests reserve capacity for scheduling; limits cap how much a container may consume.',
        'Missing requests lead to noisy-neighbor surprises; huge requests leave nodes unschedulable.',
        'GPU device requests belong to specialized platform work—see Platform and GPU courses for that path.'
      ],
      example: 'resources.requests.cpu: 100m · memory: 256Mi',
      next_step_action: 'Set tentative CPU/memory requests for a sample API Pod and note what happens if they are far too high. For nvidia.com/gpu scheduling, continue in Platform Engineering.'
    },

    // 06. Infrastructure as Code
    {
      topic_id: 'do-iac-declarative',
      chapter: 'Infrastructure as Code',
      title: 'Declarative vs Imperative',
      level: 'Beginner',
      summary: 'Prefer describing the desired end state over a long checklist of manual click-ops steps.',
      points: [
        'Imperative steps (“create this VM, then this rule”) are hard to replay and audit.',
        'Declarative tools compute a plan from desired state versus current state.',
        'Reviewed files in Git become the source of truth for infrastructure changes.'
      ],
      example: 'desired: 2 public subnets → tool plans create/update/delete',
      next_step_action: 'Rewrite a short manual provision checklist as a desired-state bullet list your team could review in Git.'
    },
    {
      topic_id: 'do-iac-terraform',
      chapter: 'Infrastructure as Code',
      title: 'Terraform / OpenTofu Mental Model',
      level: 'Intermediate',
      summary: 'Use providers, resources, and state to create cloud objects repeatably from code.',
      points: [
        'Providers talk to APIs (cloud, DNS, SaaS); resources declare individual objects.',
        'State tracks what the tool believes exists so plans can be accurate.',
        'Plan before apply; remote state and locking matter for teams.'
      ],
      example: 'terraform plan → terraform apply (with remote state)',
      next_step_action: 'Read a small Terraform or OpenTofu module and identify provider, resource, and where state would live.'
    },
    {
      topic_id: 'do-iac-ansible',
      chapter: 'Infrastructure as Code',
      title: 'Configuration Management with Ansible',
      level: 'Intermediate',
      summary: 'Converge host packages, files, and services to a known config when cloud images alone are not enough.',
      points: [
        'Playbooks list idempotent tasks: install package, template file, enable service.',
        'Inventory groups hosts; the same play can harden many machines consistently.',
        'IaC provisions the box; config management keeps the OS and agents aligned over time.'
      ],
      example: 'playbook: apt install → copy config → systemctl enable --now',
      next_step_action: 'Write a three-task playbook sketch that installs an agent, drops a config file, and ensures a service is running.'
    },
    {
      topic_id: 'do-iac-gitops-platform',
      chapter: 'Infrastructure as Code',
      title: 'GitOps with Helm & Argo CD → Platform',
      level: 'Intermediate',
      summary: 'Full GitOps for model endpoints with Helm and Argo CD lives in Platform Engineering—follow that path next.',
      points: [
        'GitOps means the cluster continuously reconciles toward manifests stored in Git.',
        'Helm packages reusable Kubernetes templates; Argo CD syncs and reports health or drift.',
        'Platform Engineering lesson “GitOps model endpoint with Helm and Argo CD” is the hands-on continuation.'
      ],
      example: 'Open Platform Engineering → GitOps model endpoint with Helm and Argo CD',
      next_step_action: 'Finish Terraform/Ansible basics here, then complete the Platform GitOps lesson for Helm + Argo CD sync and rollback.'
    },

    // 07. Observability & Reliability
    {
      topic_id: 'do-obs-metrics',
      chapter: 'Observability & Reliability',
      title: 'Metrics That Matter',
      level: 'Beginner',
      summary: 'Watch rates, errors, and latency so you notice regressions before users open tickets.',
      points: [
        'Golden signals usually include traffic, errors, latency, and saturation.',
        'Time series systems scrape or push metrics and power dashboards and alerts.',
        'A metric without a clear owner or action becomes noise.'
      ],
      example: 'req/s · error% · p95 latency · CPU/mem saturation',
      next_step_action: 'Pick one service and write the four golden signals you would graph first.'
    },
    {
      topic_id: 'do-obs-logs',
      chapter: 'Observability & Reliability',
      title: 'Centralized Logs',
      level: 'Beginner',
      summary: 'Ship structured logs to a searchable store so incidents do not depend on SSH and local files.',
      points: [
        'Structured fields (request_id, status, duration) make filtering and correlation possible.',
        'Agents or sidecars forward logs; retention and PII rules must be intentional.',
        'Logs explain a single event; metrics show the trend around it.'
      ],
      example: '{"request_id":"7f32","status":500,"msg":"db timeout"}',
      next_step_action: 'Define a minimal JSON log line for an API and list three fields you would always index.'
    },
    {
      topic_id: 'do-obs-traces',
      chapter: 'Observability & Reliability',
      title: 'Distributed Traces',
      level: 'Intermediate',
      summary: 'Follow one request across services with a shared trace id to find where time was spent.',
      points: [
        'A trace is a tree of spans; each span is timed work in one service or dependency.',
        'Context propagation carries the trace id over HTTP and messaging boundaries.',
        'Traces answer “where?” when metrics only say “something is slow.”'
      ],
      example: 'trace_id=7f32 → gateway → api → db spans',
      next_step_action: 'Sketch the spans you would expect for a checkout request that hits API, payments, and a database.'
    },
    {
      topic_id: 'do-obs-slo-alerting',
      chapter: 'Observability & Reliability',
      title: 'SLIs, SLOs & Alerting',
      level: 'Intermediate',
      summary: 'Define user-facing success measures and alert on burn rate, not on every noisy CPU blip.',
      points: [
        'An SLI is a measurable indicator (for example successful requests); an SLO is the target over a window.',
        'Error budgets quantify how much unreliability you can afford while still shipping.',
        'Good alerts are actionable, tied to user impact, and routed to an owner.'
      ],
      example: 'SLO: 99.9% successful requests / 30 days',
      next_step_action: 'Write one SLI/SLO pair for a critical API and one alert condition that would page a human.'
    },

    // 08. Security, Cloud & Operations
    {
      topic_id: 'do-sec-iam',
      chapter: 'Security, Cloud & Operations',
      title: 'Identity, Least Privilege & IAM',
      level: 'Intermediate',
      summary: 'Grant every human and workload only the permissions required for its job.',
      points: [
        'Authenticate who (or what) is calling; authorize which actions they may take.',
        'Roles and policies should prefer narrow scopes and short-lived credentials.',
        'Break-glass admin access needs logging and a clear recovery process.'
      ],
      example: 'workload role: read secrets/app-api · deny wildcard admin',
      next_step_action: 'List the permissions one deploy role needs and cross out anything that is not required for deploys.'
    },
    {
      topic_id: 'do-sec-tls-network',
      chapter: 'Security, Cloud & Operations',
      title: 'TLS & Network Boundaries',
      level: 'Intermediate',
      summary: 'Encrypt traffic in transit and limit which networks can reach sensitive services.',
      points: [
        'TLS authenticates endpoints and encrypts bytes between clients and services.',
        'Security groups, firewalls, and network policies shrink the blast radius of a compromise.',
        'Public exposure should be intentional, monitored, and terminated at a known edge.'
      ],
      example: 'HTTPS at edge · private DB subnet · deny by default',
      next_step_action: 'Draw a simple trust boundary: public edge, app tier, and data tier, and mark where TLS terminates.'
    },
    {
      topic_id: 'do-ops-backup-dr',
      chapter: 'Security, Cloud & Operations',
      title: 'Backup & Disaster Recovery',
      level: 'Intermediate',
      summary: 'Define what you must restore, how fresh backups must be, and how you prove restores work.',
      points: [
        'RPO is how much data you can lose; RTO is how long recovery may take.',
        'Backups that were never restored are hopes, not a plan.',
        'Document ownership, runbooks, and dependencies before an outage forces improvisation.'
      ],
      example: 'RPO 1h · RTO 4h · monthly restore drill',
      next_step_action: 'Write RPO/RTO for one datastore and schedule a restore test outline.'
    },
    {
      topic_id: 'do-ops-cost-capacity',
      chapter: 'Security, Cloud & Operations',
      title: 'Capacity, Cost & FinOps Basics',
      level: 'Intermediate',
      summary: 'Relate traffic, headroom, and cloud spend so scale decisions stay intentional.',
      points: [
        'Capacity planning starts from demand, SLOs, and failure domains—not from gut feel alone.',
        'Idle resources and oversized instances dominate surprise bills.',
        'Tagging, budgets, and regular right-sizing reviews keep cost visible to owners.'
      ],
      example: 'peak RPS × cost/hour per replica → monthly estimate',
      next_step_action: 'After this course, continue into Platform Engineering for MLOps, LLM serving, and GPU scheduling on top of these DevOps foundations.'
    }
  ]
};
