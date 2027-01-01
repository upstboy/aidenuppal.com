// Site-wide settings.
export const SITE = {
  title: 'Aiden Uppal',
  author: 'Aiden Uppal',
  url: 'https://aidenuppal.com',

  // Used for <meta description> and link previews. Keep it to one plain sentence.
  description: 'Projects and notes from Aiden Uppal, mostly robots and microcontrollers.',

  // Link preview picture for pages without a cover of their own. 1200x630, in public/.
  socialImage: '/social-preview.jpg',

  // Home page intro. Write it the way you would say it out loud.
  hero: {
    heading: "Hey, I'm Aiden.",
    // The heading cycles through these greetings, like Apple's "hello" screen.
    greetings: [
      { text: "Hey, I'm Aiden.", lang: 'en' },
      { text: '你好，我叫乌博德', lang: 'zh-CN' },
    ],
    text: 'I like building robots and messing around with microcontrollers. This is where I keep track of my projects and write about other things now and then.',
  },

  // Set any link to an empty string to hide it from the footer and About page.
  social: {
    github: 'https://github.com/upstboy',
    email: 'mailto:hello@aidenuppal.com', // forwards to Gmail via Cloudflare Email Routing
    linkedin: '',
    youtube: '',
  },

  // How many posts the home page lists. Projects all appear in the carousel.
  home: {
    recentPosts: 5,
  },
};
