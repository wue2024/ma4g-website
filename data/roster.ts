// Who is on the team, in the order they appear on the site.
// Bios and photos are in people.ts. Steps: docs/updating-the-team.md
//
// - One line per person. The name must match people.ts exactly.
// - To move someone, such as to alumni, cut their line and paste it into the new group.
// - List team leads first. Groups with nobody in them are hidden.

import type { PersonName } from "./people";

export type Group = {
  title: string;
  // photo is only needed to use a different one from people.ts.
  members: { name: PersonName; role?: string; photo?: string }[];
};

// Our Team page: large cards at the top
export const leadership: Group[] = [
  {
    title: "Outgoing Co-Presidents",
    members: [
      { name: "Angie Huang" },
      { name: "Sophia Jin" },
    ],
  },
  {
    title: "Incoming President",
    members: [
      { name: "Angelina Wang" },
    ],
  },
  {
    title: "Founder",
    members: [
      { name: "Natalie Shell" },
    ],
  },
];

// Our Team page: teams
export const teams: Group[] = [
  {
    title: "Problem Set Team",
    members: [
      { name: "Adya Garg", role: "Team Lead" },
      { name: "Helen Wan", role: "Problem Set Team Member" },
      { name: "Avery Xu", role: "Problem Set Team Member" },
      { name: "Eileen Wu", role: "Problem Set Team Member" },
      { name: "Yunong Wu", role: "Problem Set Team Member" },
      { name: "Thanishkka Vijayabaskar", role: "Problem Set Team Member" },
      { name: "Emma Yu", role: "Problem Set Team Member" },
      { name: "Ella Zheng", role: "Problem Set Team Member" },
      { name: "Aashita Mandiwal", role: "Problem Set Team Member" },
      { name: "Adwita Mandiwal", role: "Problem Set Team Member" },
      { name: "Violette Yang", role: "Problem Set Team Member" },
      { name: "Elaine Zhou", role: "Problem Set Team Member" },
    ],
  },
  {
    title: "Communications Team",
    members: [
      { name: "Angelina Wang", role: "Team Lead" },
      { name: "Evelyn Qiao", role: "Team Lead" },
      { name: "Fiona Liu", role: "Newsletter Manager" },
      { name: "Advika Asthana", role: "Communications Member" },
      { name: "Rory Hu", role: "Communications Member" },
      { name: "Michelle Zheng", role: "Communications Member" },
      { name: "Sahanya Pallikonda", role: "Communications Member" },
      { name: "Eva Lin", role: "Communications Member" },
      { name: "Chelsea Lu", role: "Communications Member & Marketing Member" },
      { name: "Melody Jing", role: "Communications Member" },
      { name: "Yuvika Kandel", role: "Communications Member" },
    ],
  },
  {
    title: "Marketing Team",
    members: [
      { name: "Lulu Wang-He", role: "Team Lead & Communications Member" },
      { name: "Christina Lu", role: "Team Lead & Social Media Manager" },
      { name: "Michelle Lin", role: "Interview Manager" },
      { name: "Kaylee Jeon", role: "Marketing Member" },
      { name: "Olivia Lee", role: "Marketing Member" },
      { name: "Manalee Chowdhury", role: "Marketing Member & Communications Member" },
      { name: "Eesha Vanamala", role: "Marketing Member" },
      { name: "Arya Nayak", role: "Marketing Member" },
      { name: "Lily Ma", role: "Marketing Member" },
      { name: "Stella Hong", role: "Marketing Member" },
      { name: "Lisa Cao", role: "Marketing Member" },
    ],
  },
];

// Alumni page: past presidents, newest first. Bios are not shown on this page.
export const formerPresidents: Group = {
  title: "Former Presidents",
  members: [
    { name: "Angie Huang", role: "Co-President, 2025" },
    { name: "Sophia Jin", role: "Co-President, 2025", photo: "sophia-jin-2025.jpg" },
    { name: "Maggie Bai", role: "Co-President, 2024" },
    { name: "Chinmayi Goyal", role: "Co-President, 2024" },
  ],
};

// Alumni page: past team leads by contest year, newest first.
export const formerTeamLeads: Group[] = [
  {
    title: "2025",
    members: [
      { name: "Ivy Guo", role: "Problem Set Team Lead" },
      { name: "Andrea Chen", role: "Communications Team Lead" },
      { name: "Alice Lee", role: "Marketing Team Lead" },
      { name: "Lulu Wang-He", role: "Marketing Team Lead" },
      { name: "Vaidehi Ramachandrula", role: "Head of Solutions Development" },
    ],
  },
  {
    title: "2024",
    members: [
      { name: "Ivy Guo", role: "Problem Set Co-Lead" },
      { name: "Sophia Jin", role: "Problem Set Co-Lead", photo: "sophia-jin-2025.jpg" },
      { name: "Andrea Chen", role: "Communications Team Lead" },
      { name: "Alice Lee", role: "Marketing Team Lead" },
      { name: "Samhitha Kovi", role: "Chief Technical Officer" },
    ],
  },
  {
    title: "2023",
    members: [
      { name: "Chinmayi Goyal", role: "Problem Set Team Lead and Technical Officer" },
      { name: "Maggie Bai", role: "Communications Team Lead and Event Manager" },
      { name: "Yunseo Ha", role: "Marketing Team Lead and Spokesperson" },
      { name: "Snigtha Mohanraj", role: "Marketing Team Lead and Event Manager" },
    ],
  },
  {
    title: "2022",
    members: [
      { name: "Kira Lewis", role: "Head of Problem Set Development" },
      { name: "Yunseo Ha", role: "Head of Marketing and Event Management" },
    ],
  },
];
