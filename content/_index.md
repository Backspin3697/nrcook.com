---
title: "Nathan Cook"
# Hero extras, rendered by layouts/home.html. Plain text only.
eyebrow: "IT on Colorado's Front Range"
loop: ["do it right", "do it well", "do it again"]
glance:
  - "IT and business development"
  - "CompTIA A+, Network+, Security+"
  - "Homelab tinkerer"
  - "Fly fisher"
---

Hi, I'm Nathan. I work in IT on Colorado's Front Range, where I help the people who run small and mid-sized businesses find the right fix for the problem in front of them, and a plan that keeps it fixed.

My early career was in retail, sales and customer service: about 15 years of it. Then came B2B sales, which I'm still doing, seven years and counting. Along the way I studied biology, ran the fishing department of an outdoor retailer, guided anglers, and left sales to go back to school for IT. A few years later I went back to sales, on purpose this time. It's a weird path, and I don't regret any of it. Each stop taught me something I still use.

## Currently

I'm a Technical Account Manager at [Solve4](https://solve4.com), a managed IT provider serving businesses from Fort Collins to Colorado Springs. Most of my day is business development: getting to know business leaders and working out how better IT can help them grow, run more efficiently, and protect their people, information and revenue. I'm also building our sales process from scratch, documented well enough that a new rep can be useful on day one.

If your business could use a partner like that, [Solve4 is a good place to start](https://solve4.com).

## How I got here

### Silicon Valley, around 1995 {.icon-computer}

I like to say that growing up in Silicon Valley during the dot-com era made tech inevitable for me. That's about half true. My first computer was an Acer Acros 486, around 1995, and I spent hours futzing with it, which usually meant breaking it and then figuring out how to fix it. Then I built desktops, and the cycle stayed the same: learn, break, fix, repeat.

### Biology and fly fishing {.icon-fish}

I didn't go straight into tech, though. I studied biology at San Jose State, with most of my coursework in molecular biology and chemistry, both organic and inorganic. At the same time I was working at the Orvis store in San Jose, which sells everything from clothing to dog gear and hunting supplies but is best known for fly fishing. So fly fishing and organic chemistry ran side by side. I ended up running the store's fishing department, which was unmanaged and struggling and made up about a third of its sales. I wasn't a fly fisher when I started. I learned the sport, worked with the store manager to turn the department around, and guided on the side for years. That's where I learned business development: how to earn trust in a field that's new to you, and how to give people a reason to come back.

### Life science sales {.icon-flask}

Molecular Devices got me out of retail, thank goodness. Between inside sales there and technical sales at Phenova in Golden, I got to put my coursework to work on the commercial side of life science companies, and I loved that part. But I'd stayed in sales mostly because it was the convenient path out of college, and I was burning out on it.

### A Wi-Fi problem {.icon-wifi}

Tech came back through a Wi-Fi problem. The consumer router that was fine in an apartment couldn't cover my first house, so I bought a simple UniFi setup, and the old interest came right back. I soon swapped the UniFi gateway for a Netgate pfSense box, specifically so I'd have to learn networking properly. That sent me deep into YouTube, mostly Lawrence Systems and Crosstalk Solutions, and showed me how much had changed while I was away.

### Back to school for IT {.icon-school}

During COVID I stepped back and reassessed, and went back to school at Front Range Community College to try IT as a career. I earned CompTIA A+ and Network+ in 2021, an A.A.S. in Computer Information Systems in 2023, and Security+ in 2025. I started on the support desk at Unbridled Solutions in 2023.

### Back to sales, by choice {.icon-loop}

Working as a tech, and helping build a go-to-market plan from scratch, changed how I saw sales. I'm more entrepreneurial than I thought, and I enjoy business development more than I ever expected to. My manager and I spent about a year working out which way I wanted to grow, more technical or more commercial. I landed on commercial, as long as part of the job stayed technical, because I enjoy the technical side of what I sell. So in 2026 I moved back into sales, by choice this time.

## The homelab

One thing tech gives me that life sciences never could: I can't run a molecular biology lab at home, but I can run a homelab. It's my main hobby, and it's where I've learned the most hands-on. It's still where I try new things before I need them at work.

At its center are two old computers running XCP-ng, an open-source hypervisor. Between them they host a couple dozen virtual machines and containers. Two Synology NAS units handle storage and backups, with an off-site copy in the cloud, and a small machine with a spare AMD graphics card wakes up when I want to run local AI models. Everything is named after places in Game of Thrones.

It runs:

- **Media:** Plex and the usual library tools, and Immich for family photos
- **Game servers for friends and family:** Minecraft (one server for the kids, one for the adults), Valheim, and a TeamSpeak voice server
- **Utilities:** network-wide ad blocking, an RSS reader, note and file sync, and a self-hosted AI chat interface
- **Monitoring and docs:** uptime checks, alerts to my phone, and a wiki where every service, change and incident gets written up
- **This website:** built automatically from a GitHub repo and served from the lab

The network is split into zones, so anything the internet can reach is kept apart from everything else. Honestly, the documentation is half the hobby.

A lot of it runs on open-source software. I love Linux, especially Debian and the distros built on it, and I love open-source projects that are well designed and well maintained, the kind with good docs and maintainers who clearly care. The lab is also where I practice what I preach on privacy. I'm a big advocate for data privacy and sovereignty: you should get to decide where your data lives and who can see it, and running my own services is how I do that at home.

My favorite lesson came from breaking it. I set up two DNS servers for redundancy and removed the public fallback, because two felt like plenty. The next night the power went out. One of the two hosts didn't come back on, and both DNS servers lived on it, so nothing in the house could look up a website. The other host did come back, but its VMs didn't, because they tried to start before the cluster was ready.

The fixes were a small retry service, new CMOS batteries, and a full cord-pull test: cut power to everything at once and watch it recover on its own. The real lesson was bigger. Two copies on the same box isn't redundancy, and you don't know a system recovers until you've pulled the plug. I bring that to work every day.

## Away from the keyboard

I'm still an active fly fisher. I don't guide anymore, but I love teaching friends and family to fish and showing them great spots in the mountains. I've also been golfing for about 30 years.

I follow football and hockey: the 49ers and Sharks first, and the Broncos and Avalanche by default. I play PC games, I travel, and I love food and wine.

A trip to Italy this year got me hooked on the humanities. My schooling was all hard sciences, so I'm making up for lost time, and right now that means reading about the Italian Renaissance.

## What drives me

Learning, mostly. The part of my work I'd do even if nobody paid me is the learning and getting better.

At work, I love connecting people with the right solution to the problem they actually have. Not a quick win, but something that scales and keeps paying off. And I love meeting people and hearing their stories. A former manager once told me, "Everyone has a story. What's yours?" I've carried that with me ever since, and I've asked it more times than I can count. So, what's yours? I'd like to hear it.
