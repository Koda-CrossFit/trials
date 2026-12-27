// The one place to edit the wording. build.js turns it into both the web page and the one-page PDF.
// In a detail line, "straight quotes" mark words a coach can say out loud; they are shown in gold.
// \n starts a new line on the web page (the PDF runs it on).
module.exports = {
  url: 'https://koda-crossfit.github.io/trials/',
  eyebrow: 'COACHES DEVELOPMENT',
  title: ['TRIAL MEMBER', 'BEST PRACTICES'],
  goal: 'Make them feel wanted. Then ask them to join.',
  phases: [
    { label: ['BEFORE', 'CLASS'], items: [
      ['Greet them first', 'Look for new people at the front. Eye contact and a firm handshake.'],
      ['Ask about their background', 'Sports? Fitness?'],
      ['Ask about limitations', 'Injuries, past injuries, anything they can’t do.'],
      ['Give a quick tour', 'Cubbies, bathrooms, water fountain, kitchen, small offices.'],
      ['Introduce them to the class', 'Quick at the whiteboard: "Everyone say hi to ___"'],
    ] },
    { label: ['DURING', 'CLASS'], items: [
      ['Check in on their workout', 'Keep checking in as you go through class.'],
      ['Have a human conversation', 'Where they’re from, family, life outside the gym.'],
    ] },
    { label: ['AFTER', 'CLASS'], items: [
      ['Talk to them right away', 'Don’t wait. "What did you think of class? Any questions?"'],
      ['Tell them we want them here', '"We’d love to have you as a member of Koda."'],
      ['Ask them to sign up', 'Don’t just hand them the postcard. "Would you like to get signed up?"\nIf they say yes, feel free to get Catherine, Hannah, Kevin or Riley to sign them up.'],
      ['Give them the rate postcard', 'If they aren’t sure, answer any concerns/questions and give them the rate postcard.'],
    ] },
  ],
  notes: [
    ['Not ready yet?', 'Ask what’s holding them back and help with it. Then invite them to another class or program. Don’t lead with a free week.'],
    ['Coaching the next class?', 'Give them the postcard during class. "We’d love to have you. If you want to sign up, tell me and I’ll go get Catherine."'],
  ],
  whyTitle: 'WHY IT MATTERS',
  why: [
    ['Right after class is the moment', 'Tomorrow they’ll be sore. In 2 or 3 days they’re way less likely to sign up.'],
    ['It’s a consultation, not a sales pitch', 'One great first class can change a life. If you believe in Koda, it’s not pushy to ask.'],
    ['5 of 10 are a maybe', '2 or 3 will love it no matter what. 2 or 3 won’t. The other 5 are up to us.'],
  ],
  close: 'Everyone’s welcome. Koda means friend.',
};
