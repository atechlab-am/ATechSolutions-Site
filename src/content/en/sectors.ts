// Page copy: /en/sectors/<slug>, English. French original: content/fr/sectors.ts (same keys, same sector ids).
export const sectorShared = {
  answerLabel: 'My answer:',
  storyTitle: 'A client story',
} as const;

export const sectorPages = {
  accountants: {
    title: 'IT for accountants, North Shore | ATechSolutions',
    description:
      'Managed IT for accounting firms on the North Shore and in Laval: tax season, Taxprep, CaseWare, QuickBooks and secure client portals.',
    h1: 'Managed IT for accounting firms on the North Shore',
    lead: 'From February to April, your firm cannot afford an outage. I look after workstations, backups and security so you can stay focused on your clients’ returns.',
    pains: {
      title: 'What I hear in accounting firms',
      intro: 'Four situations come back every year, nearly always at the worst possible time.',
      items: [
        {
          title: 'A workstation dies in the middle of tax season',
          text: 'Taxprep or CaseWare will not open on April 28, and the client’s return has to go out tonight.',
          answer: 'I prepare your computers before the season: updates done in January, not April, and one person you can call directly when something breaks.',
        },
        {
          title: 'QuickBooks data and client files have no reliable backup',
          text: 'The accounting file lives on one computer, or on a USB key in a drawer.',
          answer: 'I set up automatic backups of your accounting software and client folders, then test a real restore.',
        },
        {
          title: 'Clients email their papers',
          text: 'Statements, T4s, ID: it all arrives as ordinary attachments in a shared mailbox.',
          answer: 'I help you set up a secure client portal and take those documents out of email inboxes.',
        },
        {
          title: 'Your clients’ financial data sits on too many devices',
          text: 'A partner’s laptop, a home computer, a phone: nobody knows exactly where the files are.',
          answer: 'I list which devices hold client files, turn on encryption there and remove access from devices that should not have it.',
        },
      ],
    },
    plans: {
      title: 'The plans, for an accounting firm',
      intro: 'Each plan is priced per user. For a firm, the count is simple: the people who open client files.',
    },
    form: {
      title: 'Book your firm’s IT assessment',
      intro: 'I come to your office ahead of the next season. Fill in the form and I will answer you personally.',
    },
  },

  'notaries-lawyers': {
    title: 'IT for notaries and lawyers, North Shore | ATechSolutions',
    description:
      'Managed IT for notary and law firms on the North Shore and in Laval: professional secrecy, document management, e-signature and departing staff.',
    h1: 'Managed IT for notaries and lawyers on the North Shore',
    lead: 'In a law or notary practice, one misdirected email or one former employee who keeps their login can reach professional secrecy. I make sure your tools keep the promise of confidentiality.',
    pains: {
      title: 'What worries practices',
      intro: 'These problems are rarely dramatic. They are quiet, which is what makes them risky.',
      items: [
        {
          title: 'Professional secrecy rests on poorly protected email and files',
          text: 'A mandate, a confidence, an exhibit: it all goes through a mailbox nobody has checked for security.',
          answer: 'I turn on multi-factor authentication, separate access by matter and tune email to reduce messages sent to the wrong person.',
        },
        {
          title: 'Document management is a pile of shared folders',
          text: 'The same document exists in three versions, in folders everyone can open.',
          answer: 'I structure the workspace with rights per matter and a history of changes, so each person sees what they should see.',
        },
        {
          title: 'The former clerk or assistant still has access',
          text: 'A departure gets handled with payroll, rarely with IT accounts.',
          answer: 'I keep an up-to-date access list and cut everything on the day someone leaves: email, files, software, phone.',
        },
        {
          title: 'Deadlines do not forgive',
          text: 'A limitation period or a court filing does not move because the server is down.',
          answer: 'I monitor your computers, keep tested backups and fix outages quickly, with someone who knows your practice.',
        },
      ],
    },
    plans: {
      title: 'The plans, for a practice',
      intro: 'In a practice everyone touches files: partners, clerks, assistants. The per-user price simply follows the size of your team.',
    },
    form: {
      title: 'Book your practice’s IT assessment',
      intro: 'I come to your office to go through access, email and files. I will answer you personally.',
    },
  },

  'insurance-brokers': {
    title: 'IT for insurance brokers, North Shore | ATechSolutions',
    description:
      'Managed IT for insurance brokerages on the North Shore and in Laval: client files, phishing and insurer MFA requirements.',
    h1: 'Managed IT for insurance brokers on the North Shore',
    lead: 'You ask your clients to prove their security measures. Your own brokerage must be able to do the same, and your insurer partners are starting to check.',
    pains: {
      title: 'What brokerages live with',
      intro: 'Your brokerage is a prime target: it holds full client files and writes to people who expect its emails.',
      items: [
        {
          title: 'Client files contain everything',
          text: 'ID, history, addresses, financial details provided for a proposal: one file opens a lot of doors for a fraudster.',
          answer: 'I limit file access to the people who need it and encrypt the computers and laptops that hold them.',
        },
        {
          title: 'The fake email that imitates an insurer or a client',
          text: 'An invoice, a request to change bank details, an "update" link: phishing looks like your everyday work.',
          answer: 'I tighten the email anti-phishing filter and show your team, in twenty minutes, what a fake looks like.',
        },
        {
          title: 'Insurers now ask for multi-factor authentication',
          text: 'Insurer portals increasingly ask for a second login factor. Your team ends up with three different authenticator apps.',
          answer: 'I set up and document multi-factor authentication on all your logins, so the day an insurer asks, you can answer yes.',
        },
      ],
    },
    plans: {
      title: 'The plans, for a brokerage',
      intro: 'Before you pick a plan, the free IT assessment lets me see what is in place and recommend what to fix first.',
    },
    form: {
      title: 'Book your brokerage’s IT assessment',
      intro: 'I look at what is in place in your brokerage and write down my recommendations. Fill in the form and I will answer you personally.',
    },
  },

  'real-estate': {
    title: 'IT for real estate agencies, North Shore | ATechSolutions',
    description:
      'Managed IT for real estate agencies on the North Shore and in Laval: mobile agents, email and wire fraud and personal devices.',
    h1: 'Managed IT for real estate agencies on the North Shore',
    lead: 'Your agents work from the car, at clients’ homes and at their own kitchen table. The office is no longer where your data lives: I protect what moves.',
    pains: {
      title: 'What complicates an agency’s work',
      intro: 'Here the risk is not in a server. It is in the phones, laptops and emails that circulate during a transaction.',
      items: [
        {
          title: 'Agents are always on the move',
          text: 'Showings, signings, appointments at the notary: the file follows the agent, not the other way round.',
          answer: 'I set up access to files from anywhere, over a protected connection, so agents work without carrying originals on a USB key.',
        },
        {
          title: 'Email and wire fraud during a transaction',
          text: 'A fraudster who slips into a conversation can swap in their own account for the trust account days before closing.',
          answer: 'I secure each agent’s email and put in a simple rule: confirm by phone before any change of bank details.',
        },
        {
          title: 'Agents use their own phones and laptops',
          text: 'Buyer and seller files sit on a device the agency does not control and that the family shares.',
          answer: 'I put a lock, encryption and remote wipe of the agency’s data on each device, without touching personal photos.',
        },
        {
          title: 'An agent leaves and takes their contacts',
          text: 'Client details stay in their phone and their mailbox.',
          answer: 'I keep the agency’s data separate from the agent’s own, so a departure does not leave things behind by accident.',
        },
      ],
    },
    plans: {
      title: 'The plans, for an agency',
      intro: 'Independent agents sometimes change agencies. The per-user price simply follows the people working with you.',
    },
    form: {
      title: 'Book your agency’s IT assessment',
      intro: 'I go through your agents’ devices, email and access. I will answer you personally.',
    },
  },

  'engineering-construction': {
    title: 'IT for engineering and construction | ATechSolutions',
    description:
      'Managed IT for engineering and construction offices, North Shore and Laval: AutoCAD and Revit files, site Wi-Fi, plan backups, powerful workstations.',
    h1: 'Managed IT for engineering and construction on the North Shore',
    lead: 'Your drawings weigh gigabytes and half your team is on site. I keep the office and the site trailer connected, and your plans safe.',
    pains: {
      title: 'What holds engineering offices back',
      intro: 'Here an outage is more than an annoyance. It idles people paid by the hour.',
      items: [
        {
          title: 'Large AutoCAD and Revit files are slow to open',
          text: 'A Revit model of several hundred megabytes takes ten minutes to open over the office network.',
          answer: 'I look for the bottleneck: network, file server or workstation, then fix what is really slowing you down.',
        },
        {
          title: 'Site trailer Wi-Fi',
          text: 'The signal drops with every truck, and tablets disconnect just as they download the latest revised drawing.',
          answer: 'I install reliable access for the trailer, with a secure link back to the office that site crews can use without a complicated password.',
        },
        {
          title: 'Plans are not backed up properly',
          text: 'A project’s drawings live on one engineer’s computer, and the last backup is a month old.',
          answer: 'I back up your plans and models automatically, keep several versions, and test restoring a real project.',
        },
        {
          title: 'Powerful workstations are costly and age badly',
          text: 'An expensive workstation that is not kept up to date becomes a risk, then a drag.',
          answer: 'I track the age and condition of your machines, plan their replacement before they fail and keep graphics drivers current.',
        },
      ],
    },
    plans: {
      title: 'The plans, for an engineering or construction office',
      intro: 'The price is per user, whether they work at the office, at home or in the trailer. Powerful workstations and the site network are sorted out during the IT assessment.',
    },
    form: {
      title: 'Book your office’s IT assessment',
      intro: 'I come to the office, and to the site if it helps. I will answer you personally.',
    },
  },
} as const;
