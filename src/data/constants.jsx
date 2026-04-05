import Icons from "../icons/Icons";

export const CARDS = Array(6)
  .fill(null)
  .map((_, i) => ({
    id: i,
    title: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    date: "14/07/2025",
  }));

export const NAV = {
  "MY PROJECTS": [
    { label: "Agents",       icon: Icons.agents       },
    { label: "AI Models",    icon: Icons.models       },
    { label: "Library",      icon: Icons.library      },
  ],
  ORCHESTRATOR: [
    { label: "Published",    icon: Icons.published    },
    { label: "Machines",     icon: Icons.machines     },
    { label: "Queues",       icon: Icons.queues       },
    { label: "Triggers",     icon: Icons.triggers     },
    { label: "Jobs",         icon: Icons.jobs         },
    { label: "Executions",   icon: Icons.executions   },
    { label: "Vault",        icon: Icons.vault        },
    { label: "Knowledge Base", icon: Icons.knowledge  },
    { label: "Key Store",    icon: Icons.keystore     },
  ],
  ADMIN: [
    { label: "Tenant",       icon: Icons.tenant       },
    { label: "Integrations", icon: Icons.integrations },
  ],
};
