// Who is on the team, in the order they appear on the site.
// Bios and photos are in people.ts. Steps: docs/updating-the-team.md
//
// - One line per person. The name must match people.ts exactly.
// - To move someone, such as to alumni, cut their line and paste it into the new group.
// - List team leads first. Groups with nobody in them are hidden.

import type { PersonName } from "./people";

export type Group = {
  title: string;
  members: { name: PersonName; role?: string }[];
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

// Alumni page
export const alumni: Group[] = [
  {
    title: "Former Presidents",
    members: [],
  },
  {
    title: "Former Team Leads",
    members: [],
  },
  {
    title: "Former Team Members",
    members: [],
  },
];
