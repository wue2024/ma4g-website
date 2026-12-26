// The games on the Math Games and Fun page.
// Pictures go in public/images/resources/games. The link is optional.

export type Game = {
  name: string;
  image: string;
  text: string;
  url?: string;
};

export const gameGroups: { title: string; games: Game[] }[] = [
  {
    title: "Elementary School",
    games: [
      {
        name: "Sleeping Queens",
        image: "sleeping-queens.jpg",
        text: "A strategy card game with a cast of queens, kings and knights",
        url: "https://www.amazon.com/dp/B0009XBY3A",
      },
      {
        name: "Fraction Tower",
        image: "fraction-tower.jpg",
        text: "An easy way to see how fractions work",
      },
      {
        name: "Uno",
        image: "uno.jpg",
        text: "The classic card game, which builds optimization skills",
        url: "https://www.amazon.com/dp/B00004TZY8",
      },
      {
        name: "Spot It!",
        image: "spot-it.jpg",
        text: "Develops focus and visual perception",
      },
      {
        name: "Rush Hour Jr.",
        image: "rush-hour-jr.jpg",
        text: "A logic game that builds problem-solving skills",
        url: "https://www.amazon.com/dp/B00GRV5JNY",
      },
      {
        name: "Yahtzee",
        image: "yahtzee.jpg",
        text: "A dice game that teaches probability",
        url: "https://www.amazon.com/dp/B00TLEMRKM",
      },
      {
        name: "Monkey Multiplier",
        image: "monkey-multiplier.jpg",
        text: "A fun way to learn multiplication tables from 1 to 10",
        url: "https://www.amazon.com/dp/B000OZRUCW",
      },
      {
        name: "24 Game",
        image: "24-game.jpg",
        text: "A math card game for number sense and speed",
        url: "https://www.amazon.com/dp/B001C8G9OA",
      },
      {
        name: "Connect 4",
        image: "connect-4.jpg",
        text: "A classic game for spatial reasoning",
        url: "https://www.amazon.com/dp/B00D8STBHY",
      },
    ],
  },
  {
    title: "Middle School",
    games: [
      {
        name: "Perplexus",
        image: "perplexus.jpg",
        text: "Teaches problem solving, hand-eye coordination and perseverance",
        url: "https://www.amazon.com/dp/B00CNNPNQI",
      },
      {
        name: "Five Crowns",
        image: "five-crowns.jpg",
        text: "An award-winning card game that mixes planning with luck",
        url: "https://www.amazon.com/dp/B00000IV35",
      },
      {
        name: "Sequence",
        image: "sequence.jpg",
        text: "A strategy game of foresight and contingency planning",
        url: "https://www.amazon.com/dp/B00000IVAK",
      },
      {
        name: "Blokus",
        image: "blokus.jpg",
        text: "A classic strategy game about spatial relations",
        url: "https://www.amazon.com/dp/B00FBWBM3G",
      },
      {
        name: "Swish",
        image: "swish.jpg",
        text: "A card game of logical reasoning and visual perception",
        url: "https://www.amazon.com/dp/B004INGVIU",
      },
      {
        name: "Qwirkle",
        image: "qwirkle.jpg",
        text: "A board game of strategy and forward thinking",
        url: "https://www.amazon.com/dp/1933054395",
      },
      {
        name: "Othello",
        image: "othello.jpg",
        text: "A strategy game about planning ahead",
        url: "https://www.amazon.com/dp/B01MXWTYLF",
      },
      {
        name: "Clue",
        image: "clue.jpg",
        text: "A murder mystery of deduction and observation",
        url: "https://www.amazon.com/dp/B01JYVHMVA",
      },
      {
        name: "Snap Circuits",
        image: "snap-circuits.jpg",
        text: "Build and experiment with electronic circuits",
        url: "https://www.amazon.com/dp/B0000683A4",
      },
    ],
  },
  {
    title: "High School",
    games: [
      {
        name: "SET",
        image: "set.jpg",
        text: "An award-winning card game of visual perception, played with speed",
        url: "https://www.amazon.com/dp/B00000IV34",
      },
      {
        name: "Settlers of Catan",
        image: "catan.jpg",
        text: "An award-winning strategy game about making the most of your resources",
        url: "https://www.amazon.com/dp/B00U26V4VQ",
      },
      {
        name: "Quarto",
        image: "quarto.jpg",
        text: "An abstract strategy game, like a more advanced Connect 4",
        url: "https://www.amazon.com/dp/B0019O198I",
      },
      {
        name: "Monopoly Deal",
        image: "monopoly-deal.jpg",
        text: "A challenging twist on the classic property-trading game",
        url: "https://www.amazon.com/dp/B00NQQTZCO",
      },
      {
        name: "Acquire",
        image: "acquire.jpg",
        text: "A board game of mergers and acquisitions",
        url: "https://www.amazon.com/dp/B01M8GA8F3",
      },
      {
        name: "Backgammon",
        image: "backgammon.jpg",
        text: "An ancient strategy game that balances defense and offense",
        url: "https://www.amazon.com/dp/B07PQFN8H8",
      },
      {
        name: "Mastermind",
        image: "mastermind.jpg",
        text: "A code-breaking game of logic and deduction",
        url: "https://www.amazon.com/dp/B00000DMBF",
      },
      {
        name: "Rummikub",
        image: "rummikub.jpg",
        text: "A tile game for math skills, focus and strategy",
        url: "https://www.amazon.com/dp/B00000IZJB",
      },
      {
        name: "Mahjong",
        image: "mahjong.jpg",
        text: "A Chinese tile game of skill, strategy and calculation",
        url: "https://www.amazon.com/dp/B07BHW1BJV",
      },
    ],
  },
];
