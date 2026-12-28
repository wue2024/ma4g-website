export type Recipient = {
  name: string;
  detail?: string;
  // Only set a place when the original results explicitly give a rank.
  place?: number;
};

export type AwardGroup = {
  title: string;
  description?: string;
  recipients: Recipient[];
};

export type ContestLink = {
  label: string;
  href: string;
  // Preserve the original URL for editors, but do not send visitors to a known dead link.
  unavailable?: boolean;
};
export type Acknowledgment = { label: string; names: string };

export type Contest = {
  year: number;
  sourceUrl: string;
  youtubeId?: string;
  groups: AwardGroup[];
  honorableMentions: AwardGroup;
  specialAwards: AwardGroup[];
  acknowledgments: Acknowledgment[];
  links: ContestLink[];
};

// Most recent first. Each entry creates a page at /past-contests/<year>.
// Historical results were migrated from the official MA4G contest pages.
// Preserve the published order; do not infer rankings for unranked categories.
// See docs/updating-past-contests.md for editing instructions.
export const contests: Contest[] = [
  {
    year: 2026,
    sourceUrl: "https://www.mathandai4girls.org/copy-of-2025",
    youtubeId: "WbYcES5RkH4",
    groups: [
      {
        title: "Top 5",
        recipients: [
          {"name": "Jelena Dong", "detail": "GA, 8th grade", "place": 1},
          {"name": "Evie Elgart", "detail": "VA, 8th grade", "place": 2},
          {"name": "Stella Cheng", "detail": "NJ, 7th grade", "place": 3},
          {"name": "Alexandra Baskakova", "detail": "MA, 7th grade", "place": 4},
          {"name": "Catherine Pennington", "detail": "CT, 8th grade", "place": 5},
        ],
      },
      {
        title: "6th–10th Place",
        recipients: [
          {"name": "Angie Zhu", "detail": "MD, 7th grade", "place": 6},
          {"name": "Ella Yu", "detail": "NY, 7th grade", "place": 7},
          {"name": "Sophia Chen", "detail": "IN, 8th grade", "place": 8},
          {"name": "Ishani Dasgupta", "detail": "CA, 6th grade", "place": 9},
          {"name": "Sharon Luk", "detail": "CA, 7th grade", "place": 10},
        ],
      },
      {
        title: "High Honors (11th–20th)",
        recipients: [
          {"name": "Samhita Yellepeddi", "detail": "TX, 8th grade", "place": 11},
          {"name": "Claire Zhuang", "detail": "AZ, 8th grade", "place": 12},
          {"name": "Youan Wu", "detail": "IL, 8th grade", "place": 13},
          {"name": "Isabelle Wang", "detail": "CA, 8th grade", "place": 14},
          {"name": "Ivy Li", "detail": "MD, 8th grade", "place": 15},
          {"name": "Harika Appalla", "detail": "CA, 8th grade", "place": 16},
          {"name": "Kate Gao", "detail": "MN, 8th grade", "place": 17},
          {"name": "Joanna Liu", "detail": "MD, 8th grade", "place": 18},
          {"name": "Stuti Chitradurga", "detail": "CA, 8th grade", "place": 19},
          {"name": "Emma Yan", "detail": "MA, 7th grade", "place": 20},
        ],
      },
      {
        title: "Rising Stars",
        recipients: [
          {"name": "Bryanna Bu", "detail": "MA, 5th and under"},
          {"name": "Ginger Kellogg", "detail": "MA, 5th and under"},
          {"name": "Hamsini Venkatesh", "detail": "NH, 5th and under"},
          {"name": "Claire Wang", "detail": "CA, 6th grade"},
          {"name": "Demi Cui", "detail": "IN, 6th grade"},
          {"name": "Aadya Trivedi", "detail": "CA, 6th grade"},
        ],
      },
    ],
    honorableMentions: {
      title: "Honorable Mention (21st–50th)",
      recipients: [
        {"name": "Julie Ye", "place": 21},
        {"name": "Suhani Joshi", "place": 22},
        {"name": "Leah Xie", "place": 23},
        {"name": "Avery M Lin", "place": 24},
        {"name": "Aashna Bavera", "place": 25},
        {"name": "Swara Warke", "place": 26},
        {"name": "Isabella Song", "place": 27},
        {"name": "Chloe Yan", "place": 28},
        {"name": "Vina Zhang", "place": 29},
        {"name": "Diksha Uppal", "place": 30},
        {"name": "Chloe Yang", "place": 31},
        {"name": "Anuya Kothari", "place": 32},
        {"name": "Aadhya Balan", "place": 33},
        {"name": "Laura Zhao", "place": 34},
        {"name": "Robin Byun", "place": 35},
        {"name": "Angela Ding", "place": 36},
        {"name": "Ira Patel", "place": 37},
        {"name": "Veronica Chen", "place": 38},
        {"name": "Arika Kundu", "place": 39},
        {"name": "Rachael Feng", "place": 40},
        {"name": "Alexa Guo", "place": 41},
        {"name": "Anna Zhang", "place": 42},
        {"name": "Emma Huang", "place": 43},
        {"name": "Shweta Upadhyay", "place": 44},
        {"name": "Anne Fei", "place": 45},
        {"name": "Katie Lu", "place": 46},
        {"name": "Akshaya Vinodh", "place": 47},
        {"name": "Karuna Uppal", "place": 48},
        {"name": "Anoushka Nair", "place": 49},
        {"name": "Seoyoon Hwang", "place": 50},
      ],
    },
    specialAwards: [
      {
        title: "Problem of the Week (POTW) Winner",
        description: "Highest cumulative Problem of the Week score.",
        recipients: [
          {"name": "Ishanvi Jha", "detail": "CT, 7th grade"},
        ],
      },
      {
        title: "Problem of the Month (POTM) Winner",
        description: "Highest cumulative Problem of the Month score.",
        recipients: [
          {"name": "Kalie Jia", "detail": "MA, 8th grade"},
        ],
      },
      {
        title: "Visionary Award",
        description: "Highest interview score among the top ten: 26.06/30.",
        recipients: [
          {"name": "Catherine Pennington", "detail": "CT, 8th grade"},
        ],
      },
      {
        title: "Computation Award",
        description: "Highest problem set score: 99/100.",
        recipients: [
          {"name": "Jelena Dong", "detail": "GA, 8th grade"},
        ],
      },
      {
        title: "Inspire Award",
        description: "Highest combined essay score: 37.25/40.",
        recipients: [
          {"name": "Angie Zhu", "detail": "MA, 7th grade"},
        ],
      },
    ],
    acknowledgments: [
      {"label": "Sponsors", "names": "Hudson River Trading, Jane Street, Automation Anywhere, Wolfram Alpha, AoPS"},
      {"label": "Jane Street", "names": "Pearl Ngai"},
      {"label": "Hudson River Trading", "names": "Michael Ma"},
      {"label": "Automation Anywhere", "names": "Joseph Lam, Celena Vasquez, Mari Vega-Valencia"},
      {"label": "Wolfram Alpha", "names": "Rachel Meenattor"},
      {"label": "AoPS", "names": "Patrick Ashman"},
      {"label": "Guest speakers", "names": "Vicki Salzman, Rachel Thomas"},
      {"label": "Founder and board member", "names": "Natalie Shell (founder), Wendy Cheng (board member)"},
      {"label": "Co-presidents", "names": "Angie Huang, Sophia Jin"},
      {"label": "Acting co-presidents", "names": "Ellie Su, Angelina Wang"},
      {"label": "Leadership team", "names": "Adya Garg, Evelyn Qiao, Fiona Liu, Minlu (Lulu) Wang-He, Christina Lu, Michelle Lin"},
      {"label": "Problem Set Team", "names": "Avery Xu, Eileen Wu, Melody Wu, Thanishkka Vijayabaskar, Emma Yu, Ella Zheng, Aashita Mandiwal, Adwita Mandiwal, Violette Yang, Elaine Zhou, Helen Wan"},
      {"label": "Communications Team", "names": "Advika Asthana, Rory Hu, Michelle Zheng, Sahanya Pallikonda, Eva Lin, Chelsea Lu, Melody Jing, Yuvika Kandel"},
      {"label": "Marketing Team", "names": "Kaylee Jeon, Olivia Lee, Manalee Chowdhury, Eesha Vanamala, Arya Nayak, Lily Ma, Stella Hong, Lisa Cao"},
    ],
    links: [
      {"label": "Problem Set", "href": "/contests/2026/problem-set.pdf"},
      {"label": "Solutions", "href": "/contests/2026/solutions.pdf"},
      {"label": "Award ceremony presentation", "href": "/contests/2026/presentation.pdf"},
    ],
  },
  {
    year: 2025,
    sourceUrl: "https://www.mathandai4girls.org/2025",
    groups: [
      {
        title: "Top 5",
        recipients: [
          {"name": "Hayden Hughes", "detail": "CT, 8th grade", "place": 1},
          {"name": "Aashita Mandiwal", "detail": "UT, 8th grade", "place": 2},
          {"name": "Ella Zheng", "detail": "CA, 8th grade", "place": 3},
          {"name": "Violette Yang", "detail": "MD, 8th grade", "place": 4},
          {"name": "Lisa Cao", "detail": "MN, 8th grade", "place": 5},
        ],
      },
      {
        title: "6th–10th Place",
        recipients: [
          {"name": "Arya Nayak", "detail": "MA, 8th grade", "place": 6},
          {"name": "Angie Zhu", "detail": "MD, 6th grade", "place": 7},
          {"name": "Youan Wu", "detail": "IL, 7th grade", "place": 8},
          {"name": "Chloe Mao", "detail": "MA, 7th grade", "place": 9},
          {"name": "Chelsea Lu", "detail": "NV, 8th grade", "place": 10},
        ],
      },
      {
        title: "High Honors (11th–20th)",
        recipients: [
          {"name": "Sophia Chen", "detail": "IN, 7th grade", "place": 11},
          {"name": "Elaine Zhou", "detail": "CT, 8th grade", "place": 12},
          {"name": "Stella Hong", "detail": "OK, 8th grade", "place": 13},
          {"name": "Melody Jing", "detail": "TX, 8th grade", "place": 14},
          {"name": "Adwita Mandiwal", "detail": "UT, 8th grade", "place": 15},
          {"name": "Jelena Dong", "detail": "GA, 7th grade", "place": 16},
          {"name": "Liz Zhang", "detail": "NC, 8th grade", "place": 17},
          {"name": "Abigail Chen", "detail": "IA, 7th grade", "place": 18},
          {"name": "Julie Ye", "detail": "CT, 7th grade", "place": 19},
          {"name": "Emma Yu", "detail": "NY, 8th grade", "place": 20},
        ],
      },
      {
        title: "Rising Stars",
        recipients: [
          {"name": "Caroline Yang", "detail": "MN, 5th grade"},
          {"name": "Divisha Nirak", "detail": "GA, 5th grade"},
          {"name": "Claire Wang", "detail": "CA, 5th grade"},
          {"name": "Chloe Yang", "detail": "CA, 6th grade"},
          {"name": "April Xu", "detail": "IA, 6th grade"},
          {"name": "Chloe Yan", "detail": "MD, 6th grade"},
        ],
      },
    ],
    honorableMentions: {
      title: "Honorable Mention (21st–50th)",
      recipients: [
        {"name": "Stella Cheng", "place": 21},
        {"name": "Catherine Pennington", "place": 22},
        {"name": "Ishanvi Jha", "place": 23},
        {"name": "Emily Nie", "place": 24},
        {"name": "Arika Kundu", "place": 25},
        {"name": "Bella Li", "place": 26},
        {"name": "Eesha Dutta", "place": 27},
        {"name": "Claire Zhuang", "place": 28},
        {"name": "Yuvika Kandel", "place": 29},
        {"name": "Emma Bai", "place": 30},
        {"name": "Mila Wang", "place": 31},
        {"name": "Robin Byun", "place": 32},
        {"name": "Vina Zhang", "place": 33},
        {"name": "Audrey Hendarto", "place": 34},
        {"name": "Annabelle Ma", "place": 35},
        {"name": "Emily Tan", "place": 36},
        {"name": "Ella Yu", "place": 37},
        {"name": "Jocelyn Hu", "place": 38},
        {"name": "Jessie Shi", "place": 39},
        {"name": "Ritisha Srivastava", "place": 40},
        {"name": "Kate Gao", "place": 41},
        {"name": "Cyra Su", "place": 42},
        {"name": "Avery Lin", "place": 43},
        {"name": "Grace Liang", "place": 44},
        {"name": "Elizabeth Kuruvila", "place": 45},
        {"name": "Moxi Zhu", "place": 46},
        {"name": "Lilliane Shen", "place": 47},
        {"name": "Prapti Venkataraman", "place": 48},
        {"name": "Ananya Sinha", "place": 49},
        {"name": "Yuhan Che", "place": 50},
      ],
    },
    specialAwards: [
      {
        title: "Discord Kahoot Winner",
        description: "Highest total score in the three Discord Kahoots.",
        recipients: [
          {"name": "Emily Tan", "detail": "GA, 8th grade"},
        ],
      },
      {
        title: "Visionary Award",
        description: "Highest interview score among the top ten: 27.16/30.",
        recipients: [
          {"name": "Lisa Cao", "detail": "MN, 8th grade"},
        ],
      },
      {
        title: "Computation Award",
        description: "Highest problem set score: 98/100.",
        recipients: [
          {"name": "Ella Zheng", "detail": "CA, 8th grade"},
        ],
      },
      {
        title: "Inspire Award",
        description: "Highest combined essay score: 37.4/40.",
        recipients: [
          {"name": "Melody Jing", "detail": "TX, 8th grade"},
        ],
      },
    ],
    acknowledgments: [
      {"label": "Sponsors", "names": "Jane Street (merchandise), D.E. Shaw (funding)"},
      {"label": "Jane Street", "names": "Marina Zambrano"},
      {"label": "D.E. Shaw", "names": "Jenny Lee, Joe Kuperschmidt, Julia Dodenhoff"},
      {"label": "Guest speakers", "names": "Dani Wicklund, Nicole Villavicencio Garduno, Annie Zhu"},
      {"label": "Founder and board member", "names": "Natalie Shell (founder), Wendy Cheng (board member)"},
      {"label": "Co-presidents", "names": "Maggie Bai, Chinmayi Goyal"},
      {"label": "Acting co-presidents", "names": "Angie Huang, Sophia Jin"},
      {"label": "Leadership team", "names": "Ivy Guo, Andrea Chen, Minlu (Lulu) Wang-He, Alice Lee, Vaidehi Ramachandrula"},
      {"label": "Problem Set Team", "names": "Jiayu (Ellie) Su, Fiona Liu, Eileen Wu, Adya Garg, Avery Xu, Yunong (Melody) Wu, Thanishkka Vijayabaskar"},
      {"label": "Communications Team", "names": "Angelina Wang, Evelyn Qiao, Advika Asthana, Rory Hu, Michelle Zheng, Sahanya Pallikonda, Eva Lin"},
      {"label": "Marketing Team", "names": "Christina Lu, Michelle Lin, Manalee Chowdhury, Eesha Vanamala, Kaylee Jeon, Olivia Lee, Helen Wan"},
      {"label": "Additional thanks", "names": "Lily Ma (2024 team member)"},
    ],
    links: [
      {"label": "Problem Set", "href": "/contests/2025/problem-set.pdf"},
      {"label": "Solutions", "href": "/contests/2025/solutions.pdf"},
      {"label": "Award ceremony presentation", "href": "/contests/2025/presentation.pdf"},
    ],
  },
  {
    year: 2024,
    sourceUrl: "https://www.mathandai4girls.org/2024",
    youtubeId: "fzYCb5MXyMs",
    groups: [
      {
        title: "Top 5",
        recipients: [
          {"name": "Rory Hu", "detail": "CA, 8th grade", "place": 1},
          {"name": "Hayden Hughes", "detail": "CT, 7th grade", "place": 2},
          {"name": "Fiona Liu", "detail": "CA, 8th grade", "place": 3},
          {"name": "Yunong Wu", "detail": "NY, 8th grade", "place": 4},
          {"name": "Michelle Lin", "detail": "VA, 8th grade", "place": 5},
        ],
      },
      {
        title: "6th–10th Place",
        recipients: [
          {"name": "Selena Ge", "detail": "MA, 8th grade", "place": 6},
          {"name": "Carolyn Wang", "detail": "TX, 8th grade", "place": 7},
          {"name": "Carolyn Cao", "detail": "MD, 8th grade", "place": 8},
          {"name": "Advika Asthana", "detail": "TX, 8th grade", "place": 9},
          {"name": "Eileen Wu", "detail": "MD, 8th grade", "place": 10},
        ],
      },
      {
        title: "High Honors (11th–20th)",
        recipients: [
          {"name": "Erin Bian", "detail": "WA, 8th grade"},
          {"name": "Elaine Wu", "detail": "TX, 8th grade"},
          {"name": "Sophia Chen", "detail": "IN, 6th grade"},
          {"name": "Emily Nie", "detail": "MN, 7th grade"},
          {"name": "Alicia Fei", "detail": "CA, 8th grade"},
          {"name": "Eva Lin", "detail": "CA, 8th grade"},
          {"name": "Ishanvi Jha", "detail": "CT, 5th grade"},
          {"name": "Victoria Huang", "detail": "CA, 8th grade"},
          {"name": "Ava Berenji", "detail": "NY, 8th grade"},
          {"name": "Jiayu Su", "detail": "CT, 8th grade"},
        ],
      },
      {
        title: "Rising Stars",
        recipients: [
          {"name": "Chloe Yang", "detail": "CA, 5th grade"},
          {"name": "Ritha Rao", "detail": "UT, 5th grade"},
          {"name": "Aven Andrews", "detail": "OH, 5th grade"},
          {"name": "Robin Byun", "detail": "CA, 6th grade"},
          {"name": "Anna Xinyi Zhang", "detail": "NJ, 6th grade"},
          {"name": "Kate Gao", "detail": "MN, 6th grade"},
        ],
      },
    ],
    honorableMentions: {
      title: "Honorable Mention (21st–50th)",
      recipients: [
        {"name": "Chelsea Lu"},
        {"name": "Angelina Wang"},
        {"name": "Michelle Zheng"},
        {"name": "Mohini Goswami"},
        {"name": "Evelyn Qiao"},
        {"name": "Violette Yang"},
        {"name": "Vivian Dai"},
        {"name": "Manalee Chowdhury"},
        {"name": "Nethra Ramkumar"},
        {"name": "Kaylee Jeon"},
        {"name": "Annabelle Ma"},
        {"name": "Olivia Lee"},
        {"name": "Arya Nayak"},
        {"name": "Sahanya Pallikonda"},
        {"name": "Katherine Long"},
        {"name": "Sophie Hall"},
        {"name": "Angelina Wan"},
        {"name": "Thanishkka Vijayabaskar"},
        {"name": "Roselyn Chen"},
        {"name": "Aria Chen"},
        {"name": "Melody Jing"},
        {"name": "Alice Cheng"},
        {"name": "Christina Lu"},
        {"name": "Liz Zhang"},
        {"name": "Iris Li"},
        {"name": "Audrey Hendarto"},
        {"name": "Eesha Vanamala"},
        {"name": "Eesha Dutta"},
        {"name": "Reya Doctor"},
        {"name": "Emma Lai"},
      ],
    },
    specialAwards: [
      {
        title: "Passion Award",
        description: "First to submit an entry.",
        recipients: [
          {"name": "Carolyn Cao", "detail": "MD, 8th grade"},
        ],
      },
      {
        title: "Inspire Award",
        description: "Highest combined essay score: 36/40.",
        recipients: [
          {"name": "Rory Hu", "detail": "CA, 8th grade"},
        ],
      },
      {
        title: "Computation Award",
        description: "Joint highest problem set score: 59.5/60.",
        recipients: [
          {"name": "Rory Hu", "detail": "CA, 8th grade"},
          {"name": "Vivian Dai", "detail": "WA, 6th grade"},
        ],
      },
    ],
    acknowledgments: [
      {"label": "Sponsors", "names": "HRT, HPE, Automation Anywhere, JPMorgan Chase, D.E. Shaw"},
      {"label": "Partner", "names": "AI4ALL"},
      {"label": "Presidents", "names": "Maggie Bai, Chinmayi Goyal"},
      {"label": "Leadership team", "names": "Ivy Guo, Sophia Jin, Angie Huang, Andrea Chen, Alice Lee"},
      {"label": "Team members", "names": "Adya Garg, Vaidehi Ramachandrula, Avery Xu, Minlu Wang-He, Helen Wan, Lily Ma, Sam Kovi"},
    ],
    links: [
      {"label": "Problem Set", "href": "/contests/2024/problem-set.pdf"},
      {"label": "Solutions", "href": "/contests/2024/solutions.pdf"},
      {"label": "Award ceremony presentation", "href": "/contests/2024/presentation.pdf"},
      {"label": "Math Kahoot video", "href": "https://www.youtube.com/watch?v=5PRhkC6Fif4"},
      {"label": "Trivia Kahoot video", "href": "https://www.youtube.com/watch?v=I_nL9AiWBBU"},
    ],
  },
  {
    year: 2023,
    sourceUrl: "https://www.mathandai4girls.org/2023",
    youtubeId: "DQrcqTc5g3M",
    groups: [
      {
        title: "Top 5",
        recipients: [
          {"name": "Minlu \"Lulu\" Wang-He", "detail": "AL, 7th grade", "place": 1},
          {"name": "Yunong Wu", "detail": "NY, 7th grade", "place": 2},
          {"name": "Tara Radoicic", "detail": "NJ, 7th grade", "place": 3},
          {"name": "Selena Ge", "detail": "MA, 7th grade", "place": 4},
          {"name": "Alice Lee", "detail": "MN, 8th grade", "place": 5},
        ],
      },
      {
        title: "6th–10th Place",
        recipients: [
          {"name": "Avery Xu", "detail": "NY, 8th grade"},
          {"name": "Annabel Rong", "detail": "GA, 8th grade"},
          {"name": "Helen Wan", "detail": "CO, 8th grade"},
          {"name": "Lily Ma", "detail": "FL, 8th grade"},
          {"name": "Mohini Goswami", "detail": "TX, 6th grade"},
        ],
      },
      {
        title: "High Honors (11th–20th)",
        recipients: [
          {"name": "Advika Asthana", "detail": "TX, 7th grade"},
          {"name": "Grace Ma", "detail": "CA, 7th grade"},
          {"name": "Anna Zhou", "detail": "MD, 8th grade"},
          {"name": "Carolyn Cao", "detail": "MD, 7th grade"},
          {"name": "Adya Garg", "detail": "VA, 8th grade"},
          {"name": "Sophia Zhou", "detail": "NY, 7th grade"},
          {"name": "Elaina Wang", "detail": "VA, 6th grade"},
          {"name": "Maelys Martel", "detail": "NY, 6th grade"},
          {"name": "Katrina Liu", "detail": "CA, 8th grade"},
          {"name": "Grace Jiao", "detail": "AZ, 6th grade"},
        ],
      },
      {
        title: "Rising Stars",
        recipients: [
          {"name": "Selena Zhou", "detail": "NH, 5th grade"},
          {"name": "Rakshana Sivakumar", "detail": "GA, 5th grade"},
          {"name": "Yuvica Rateshwar", "detail": "NJ, 5th grade"},
          {"name": "Aava Dadmarz-Parang", "detail": "PA, 6th grade"},
          {"name": "Cyra Su", "detail": "CA, 6th grade"},
          {"name": "Caroline Stephan", "detail": "PA, 6th grade"},
        ],
      },
    ],
    honorableMentions: {
      title: "Honorable Mention (21st–50th)",
      recipients: [
        {"name": "Ariel Fu"},
        {"name": "Angela Yu"},
        {"name": "Abigail Karpova"},
        {"name": "Divya Thirumala"},
        {"name": "Chaeran Alyssa Oh"},
        {"name": "Helen Peng"},
        {"name": "Christabelle Kirkham"},
        {"name": "Emma Mao"},
        {"name": "Amber Zhou"},
        {"name": "Jiayu Su"},
        {"name": "Suhita Sainathuni"},
        {"name": "Dhayashree Ravi"},
        {"name": "Olivia Sun"},
        {"name": "Eva Koshy"},
        {"name": "Bernice Zhang"},
        {"name": "Angelina Wan"},
        {"name": "Suri Zhou"},
        {"name": "Alyson Lee"},
        {"name": "Kathleen Wang"},
        {"name": "Yinuo Zhou"},
        {"name": "Joanna Hu"},
        {"name": "Eliane Martel"},
        {"name": "Olivia Cheng"},
        {"name": "Abby Kesmodel"},
        {"name": "Rachel Shuai"},
        {"name": "Elizabeth Soldatenkov"},
        {"name": "Angelina Wang"},
        {"name": "Mia Zhao"},
        {"name": "Carolyn Wang"},
        {"name": "Kaylee Jeon"},
      ],
    },
    specialAwards: [
      {
        title: "Passion Award",
        description: "First to submit an entry two years in a row.",
        recipients: [
          {"name": "Selena Ge", "detail": "MA, 7th grade"},
        ],
      },
      {
        title: "Inspire Award",
        description: "Highest combined essay score.",
        recipients: [
          {"name": "Advika Asthana", "detail": "TX, 7th grade"},
        ],
      },
      {
        title: "Computation Award",
        description: "Highest problem set score: 57.5/60.",
        recipients: [
          {"name": "Alice Lee", "detail": "MN, 8th grade"},
        ],
      },
    ],
    acknowledgments: [
      {"label": "Sponsors", "names": "HPE, Automation Anywhere, JPMorgan Chase, D.E. Shaw"},
      {"label": "Partners", "names": "MathCounts, AI4ALL"},
      {"label": "Team leaders", "names": "Yunseo Ha, Maggie Bai, Chinmayi Goyal, Snigtha Mohanraj"},
      {"label": "Team members", "names": "Alicia Li, Vaidehi Ramachandrula, Sophia Jin, Olivia Ahn, Andrea Chen, Ivy Guo, Anika Rajaram, Samhitha Kovi, Angie Huang, Sophia Yan"},
    ],
    links: [
      {"label": "Problem Set", "href": "/contests/2023/problem-set.pdf"},
      {"label": "Solutions", "href": "/contests/2023/solutions.pdf"},
      {"label": "Award ceremony presentation", "href": "/contests/2023/presentation.pptx"},
      {"label": "Trivia Kahoot", "href": "https://create.kahoot.it/share/ma4g-award-ceremony-kahoot/224cc502-9f25-458d-af99-8a68ed8739d4"},
      {"label": "Math Kahoot", "href": "https://create.kahoot.it/share/2023-math-and-ai-4-girls-math-kahoot/71c5b468-cf5b-4dc2-a959-19ce925b7db8"},
    ],
  },
  {
    year: 2022,
    sourceUrl: "https://www.mathandai4girls.org/2022",
    youtubeId: "2Y2WJ1HK5XU",
    groups: [
      {
        title: "Top 5",
        recipients: [
          {"name": "Adrita Samanta", "detail": "MA, 8th grade", "place": 1},
          {"name": "Anika Rajaram", "detail": "CA, 8th grade", "place": 2},
          {"name": "Sophia Jin", "detail": "IA, 8th grade", "place": 3},
          {"name": "Angie Huang", "detail": "MN, 8th grade", "place": 4},
          {"name": "Adya Garg", "detail": "VA, 7th grade", "place": 5},
        ],
      },
      {
        title: "6th–10th Place",
        recipients: [
          {"name": "Advika Asthana", "detail": "TX, 6th grade"},
          {"name": "Catherine Xu", "detail": "IA, 8th grade"},
          {"name": "Tina Gao", "detail": "AL, 8th grade"},
          {"name": "Vaidehi Ramachandrula", "detail": "WI, 8th grade"},
          {"name": "Yunong Wu", "detail": "NY, 6th grade"},
        ],
      },
      {
        title: "High Honors (11th–20th)",
        recipients: [
          {"name": "Alicia Li", "detail": "NY, 8th grade"},
          {"name": "Audrey Wang", "detail": "CA, 8th grade"},
          {"name": "Isabella Deng", "detail": "CT, 7th grade"},
          {"name": "Olivia Ahn", "detail": "CA, 8th grade"},
          {"name": "Ryka Chopra", "detail": "CA, 8th grade"},
          {"name": "Samhitha Kovi", "detail": "GA, 8th grade"},
          {"name": "Sophia Hou", "detail": "VA, 8th grade"},
          {"name": "Sophia Yan", "detail": "MA, 8th grade"},
          {"name": "Tara Radoicic", "detail": "NJ, 6th grade"},
          {"name": "Yutong Wang", "detail": "NY, 8th grade"},
        ],
      },
      {
        title: "Rising Stars",
        recipients: [
          {"name": "Kaylee Jeon", "detail": "FL, 6th grade"},
          {"name": "Ria Aggarwal", "detail": "FL, 6th grade"},
          {"name": "Selena Ge", "detail": "MA, 6th grade"},
          {"name": "Angelina Wan", "detail": "CO, 5th grade"},
          {"name": "Aubrey Lindquist", "detail": "CT, 5th grade"},
          {"name": "Jolene He", "detail": "NY, 5th grade"},
        ],
      },
    ],
    honorableMentions: {
      title: "Honorable Mention (21st–50th)",
      recipients: [
        {"name": "Abby Kesmodel", "detail": "CT, 7th grade"},
        {"name": "Amber Zhou", "detail": "NY, 7th grade"},
        {"name": "Annabel Rong", "detail": "GA, 7th grade"},
        {"name": "Aparna Iyer", "detail": "NJ, 8th grade"},
        {"name": "Carolyn Cao", "detail": "MD, 6th grade"},
        {"name": "Cindy Wang", "detail": "IL, 8th grade"},
        {"name": "Eliana Wang", "detail": "MD, 8th grade"},
        {"name": "Erin Chen", "detail": "IA, 7th grade"},
        {"name": "Eva Koshy", "detail": "IL, 7th grade"},
        {"name": "Grace Jiao", "detail": "AZ, 5th grade"},
        {"name": "Jennifer Chen", "detail": "CA, 8th grade"},
        {"name": "Jiayu Su", "detail": "CT, 6th grade"},
        {"name": "Jiwoo Kim", "detail": "NJ, 7th grade"},
        {"name": "Kennedy Do", "detail": "CT, 6th grade"},
        {"name": "Lucy Sheng", "detail": "CA, 8th grade"},
        {"name": "Maggie Luo", "detail": "CT, 5th grade"},
        {"name": "Medha Thippireddy", "detail": "NJ, 6th grade"},
        {"name": "Melissa Yu", "detail": "CA, 5th grade"},
        {"name": "Rachel Du", "detail": "VA, 8th grade"},
        {"name": "Rebecca Jihyo Kim", "detail": "NJ, 6th grade"},
        {"name": "Sharada Suresh", "detail": "NJ, 8th grade"},
        {"name": "Sitong Wu", "detail": "OR, 7th grade"},
        {"name": "Sophia Lin", "detail": "NY, 8th grade"},
        {"name": "Suri Zhou", "detail": "NJ, 5th grade"},
        {"name": "Tiffany Tian", "detail": "NJ, 7th grade"},
        {"name": "Vaishnavi Mudumbi", "detail": "NJ, 7th grade"},
        {"name": "Valerie Fu", "detail": "IN, 7th grade"},
        {"name": "Vivian Lei", "detail": "CA, 8th grade"},
        {"name": "Xinyue Cynthia Zhang", "detail": "NY, 7th grade"},
        {"name": "Yinuo Zhou", "detail": "NJ, 6th grade"},
      ],
    },
    specialAwards: [
      {
        title: "Tenacity Award",
        description: "Identified and reported a problem set error.",
        recipients: [
          {"name": "Sophia Jin", "detail": "IA, 8th grade"},
        ],
      },
      {
        title: "Computation Award",
        description: "Highest problem set score: 59.5/60.",
        recipients: [
          {"name": "Catherine Xu", "detail": "IA, 8th grade"},
        ],
      },
      {
        title: "Award Ceremony Kahoot Winner",
        description: "Won both ceremony Kahoots and received two $25 gift cards.",
        recipients: [
          {"name": "Adya Garg", "detail": "VA, 7th grade"},
        ],
      },
    ],
    acknowledgments: [
      {"label": "Sponsors", "names": "HPE, Automation Anywhere, JPMorgan Chase, D.E. Shaw"},
      {"label": "Partners", "names": "MathCounts, AI4ALL"},
      {"label": "Team members", "names": "Yunseo Ha, Kira Lewis, Chinmayi Goyal, Maggie Bai, Snigtha Mohanraj, Andrea Chen, Ivy Guo, Daria Bondarenko, Sailalitha Kodukula"},
    ],
    links: [
      {"label": "Problem Set", "href": "/contests/2022/problem-set.pdf"},
      {"label": "Solutions", "href": "/contests/2022/solutions.pdf"},
      {"label": "Award ceremony presentation", "href": "/contests/2022/presentation.pdf"},
      {"label": "Trivia Kahoot", "href": "https://create.kahoot.it/details/40a9b296-6c21-40f2-9071-958c58ab1bf1"},
      {"label": "Math Kahoot", "href": "https://create.kahoot.it/details/9f662c06-8354-4a4f-8eb1-2f389e838df1"},
    ],
  },
  {
    year: 2021,
    sourceUrl: "https://www.mathandai4girls.org/2021",
    youtubeId: "RUP20lfAY14",
    groups: [
      {
        title: "Top 10",
        recipients: [
          {"name": "Amritha Praveen", "detail": "IL, 6th grade", "place": 1},
          {"name": "Kira Lewis", "detail": "NY, 8th grade", "place": 2},
          {"name": "Advika Asthana", "detail": "TX, 5th grade", "place": 3},
          {"name": "Ishani Agarwal", "detail": "CA, 8th grade", "place": 4},
          {"name": "Yunseo Ha", "detail": "AL, 8th grade", "place": 5},
          {"name": "Chinmayi Goyal", "detail": "NY, 8th grade", "place": 6},
          {"name": "Anastasia Lee", "detail": "NY, 8th grade", "place": 7},
          {"name": "Anika Rajaram", "detail": "CA, 7th grade", "place": 8},
          {"name": "Sailalitha Kodukula", "detail": "FL, 8th grade", "place": 9},
          {"name": "Andrea Chen", "detail": "NJ, 8th grade", "place": 10},
        ],
      },
      {
        title: "High Honors",
        recipients: [
          {"name": "Catherine Xu", "detail": "IA, 7th grade"},
          {"name": "Cindy Wang", "detail": "IL, 7th grade"},
          {"name": "Daria Bondarenko", "detail": "NJ, 7th grade"},
          {"name": "Hillary Xie", "detail": "NJ, 7th grade"},
          {"name": "Ivy Guo", "detail": "MD, 8th grade"},
          {"name": "Jessie Zhang", "detail": "NJ, 5th grade"},
          {"name": "Maggie Bai", "detail": "IL, 8th grade"},
          {"name": "Selena Ge", "detail": "MA, 5th grade"},
          {"name": "Snigtha Mohanraj", "detail": "CT, 8th grade"},
          {"name": "Vaidehi Ramachandrula", "detail": "WI, 7th grade"},
        ],
      },
      {
        title: "Rising Stars",
        recipients: [
          {"name": "Emily Bortolato", "detail": "NJ, 5th grade"},
          {"name": "Satya Daftuar", "detail": "CT, 5th grade"},
          {"name": "Kennedy Do", "detail": "CT, 5th grade"},
          {"name": "Emma Bialowas", "detail": "TX, 6th grade"},
          {"name": "Emma Mao", "detail": "CT, 6th grade"},
          {"name": "Tiffany Tian", "detail": "NJ, 6th grade"},
        ],
      },
    ],
    honorableMentions: {
      title: "Honorable Mention",
      recipients: [
        {"name": "Amani Gupta", "detail": "NY, 8th grade"},
        {"name": "Amber Zhou", "detail": "NY, 6th grade"},
        {"name": "Aviva Wang", "detail": "NC, 7th grade"},
        {"name": "Eliane Martel", "detail": "NY, 6th grade"},
        {"name": "Hannah Engel", "detail": "NC, 8th grade"},
        {"name": "Hathaway Liparidis", "detail": "CT, 7th grade"},
        {"name": "Isabella Deng", "detail": "CT, 6th grade"},
        {"name": "Jane Xie", "detail": "NY, 6th grade"},
        {"name": "Janice Lee", "detail": "CA, 8th grade"},
        {"name": "Jiwoo Kim", "detail": "NJ, 6th grade"},
        {"name": "Joanna Liu", "detail": "NJ, 8th grade"},
        {"name": "Jovitta Sabu", "detail": "TX, 8th grade"},
        {"name": "Juna Lee", "detail": "NJ, 7th grade"},
        {"name": "Katherine Lu", "detail": "NY, 8th grade"},
        {"name": "Laura Kay", "detail": "CA, 6th grade"},
        {"name": "Lilian Hui", "detail": "VA, 6th grade"},
        {"name": "Lily Notkin", "detail": "NJ, 8th grade"},
        {"name": "Lydia Martel", "detail": "NY, 8th grade"},
        {"name": "Madeline Oyakawa", "detail": "TX, 7th grade"},
        {"name": "Madison Fang", "detail": "FL, 6th grade"},
        {"name": "Nishita Patibandla", "detail": "NJ, 7th grade"},
        {"name": "Rose Korff", "detail": "NY, 8th grade"},
        {"name": "Ryka Chopra", "detail": "CA, 7th grade"},
        {"name": "Sanya Shekhar", "detail": "NJ, 6th grade"},
        {"name": "Shruti Arun", "detail": "CO, 7th grade"},
        {"name": "Sophia Leng", "detail": "CT, 8th grade"},
        {"name": "Vanessa Zhou", "detail": "CA, 7th grade"},
        {"name": "Victoria Cheng", "detail": "NY, 5th grade"},
        {"name": "Vivian Lei", "detail": "CA, 7th grade"},
        {"name": "Yunong Wu", "detail": "NY, 5th grade"},
      ],
    },
    specialAwards: [
      {
        title: "Computation Award",
        description: "Perfect score on the problem set.",
        recipients: [
          {"name": "Chinmayi Goyal", "detail": "NY, 8th grade"},
        ],
      },
    ],
    acknowledgments: [
    ],
    links: [
      {"label": "Problem Set", "href": "https://drive.google.com/file/d/1xRr5XJoanyX_qNiOiLlqIm2ZEUdUAC-u/view?usp=sharing", "unavailable": true},
      {"label": "Solutions", "href": "https://drive.google.com/file/d/1UZcCJHXe67R4mnCuu7J60urmA2HIxMyu/view?usp=sharing", "unavailable": true},
      {"label": "Award ceremony presentation", "href": "https://docs.google.com/presentation/d/1-TPeic8DarXdylghAc_0vXEp8EHWN_BEZfcittlk5IM/edit?usp=sharing", "unavailable": true},
      {"label": "Math Kahoot", "href": "https://create.kahoot.it/share/math-and-ai-4-girls-countdown/e3c5256a-7aee-4020-86f6-652e1f417a95"},
      {"label": "Trivia Kahoot", "href": "https://create.kahoot.it/share/math-and-ai-4-girls-award-ceremony/9c4dfcbe-33aa-4977-83c6-01fa6a0928cd"},
    ],
  },
];
