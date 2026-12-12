/*
  Echoes quote data. Edit this file to add people or quotes; the app needs no other change.

  PEOPLE: one entry per person. The key (e.g. mandela) is the person's id.
    name, years, living (true/false), field (one of FIELDS), role, bio

  QUOTES: one entry per quote.
    id      unique, e.g. 'q40'. Never reuse an id: saved quotes on phones point to it.
    p       the person's id from PEOPLE
    t       the quote text
    v       true  = "Sourced" (you know where it was said or written)
            false = "Attributed" (widely credited, original not confirmed)
    s       the source, or why it is only attributed
    topics  one or more of TOPICS
*/
window.ECHOES_DATA = {
  TOPICS: ['Courage', 'Change', 'Leadership', 'Resilience', 'Science', 'Art'],
  FIELDS: ['All fields', 'Leaders', 'Scientists', 'Artists', 'Writers', 'Activists'],

  PEOPLE: {
    mandela: { name: 'Nelson Mandela', years: '1918–2013', living: false, field: 'Leaders', role: 'Statesman', bio: 'Anti-apartheid leader who became South Africa’s first democratically elected president.' },
    einstein: { name: 'Albert Einstein', years: '1879–1955', living: false, field: 'Scientists', role: 'Physicist', bio: 'Theoretical physicist best known for the theory of relativity.' },
    curie: { name: 'Marie Curie', years: '1867–1934', living: false, field: 'Scientists', role: 'Physicist and chemist', bio: 'Pioneer of research on radioactivity and the first person to win Nobel Prizes in two sciences.' },
    kahlo: { name: 'Frida Kahlo', years: '1907–1954', living: false, field: 'Artists', role: 'Painter', bio: 'Mexican painter known for vivid self-portraits and work rooted in Mexican culture.' },
    angelou: { name: 'Maya Angelou', years: '1928–2014', living: false, field: 'Writers', role: 'Poet and memoirist', bio: 'American poet, memoirist and civil rights activist, best known for I Know Why the Caged Bird Sings.' },
    malala: { name: 'Malala Yousafzai', years: 'b. 1997', living: true, field: 'Activists', role: 'Education activist', bio: 'Pakistani campaigner for girls’ education and the youngest Nobel Peace Prize laureate.' },
    mobama: { name: 'Michelle Obama', years: 'b. 1964', living: true, field: 'Leaders', role: 'Author, former First Lady', bio: 'Lawyer, author of Becoming, and First Lady of the United States from 2009 to 2017.' },
    bobama: { name: 'Barack Obama', years: 'b. 1961', living: true, field: 'Leaders', role: 'Former US President', bio: 'The 44th President of the United States, in office from 2009 to 2017.' },
    dolly: { name: 'Dolly Parton', years: 'b. 1946', living: true, field: 'Artists', role: 'Singer-songwriter', bio: 'Country music singer-songwriter, actor and founder of the Imagination Library.' },
    greta: { name: 'Greta Thunberg', years: 'b. 2003', living: true, field: 'Activists', role: 'Climate activist', bio: 'Swedish climate activist who started the school strike for climate in 2018.' }
  },

  QUOTES: [
    // Nelson Mandela
    { id: 'q1', p: 'mandela', t: 'It always seems impossible until it’s done.', v: false, s: 'Widely attributed. No confirmed original speech or text.', topics: ['Courage', 'Resilience'] },
    { id: 'q2', p: 'mandela', t: 'Education is the most powerful weapon which you can use to change the world.', v: true, s: 'Speech at the launch of the Mindset Network, Johannesburg, 2003', topics: ['Change', 'Leadership'] },
    { id: 'q16', p: 'mandela', t: 'I learned that courage was not the absence of fear, but the triumph over it.', v: true, s: 'Long Walk to Freedom, 1994', topics: ['Courage'] },
    { id: 'q17', p: 'mandela', t: 'For to be free is not merely to cast off one’s chains, but to live in a way that respects and enhances the freedom of others.', v: true, s: 'Long Walk to Freedom, 1994', topics: ['Leadership', 'Change'] },
    { id: 'q18', p: 'mandela', t: 'It is an ideal which I hope to live for and to achieve. But if needs be, it is an ideal for which I am prepared to die.', v: true, s: 'Statement from the dock, Rivonia Trial, 1964', topics: ['Courage', 'Leadership'] },

    // Albert Einstein
    { id: 'q3', p: 'einstein', t: 'Imagination is more important than knowledge.', v: true, s: 'Interview in The Saturday Evening Post, 1929', topics: ['Science', 'Art'] },
    { id: 'q4', p: 'einstein', t: 'Life is like riding a bicycle. To keep your balance you must keep moving.', v: true, s: 'Letter to his son Eduard, 1930', topics: ['Resilience'] },
    { id: 'q19', p: 'einstein', t: 'The important thing is not to stop questioning. Curiosity has its own reason for existing.', v: true, s: 'Interview with William Miller, LIFE magazine, 1955', topics: ['Science'] },
    { id: 'q20', p: 'einstein', t: 'Anyone who has never made a mistake has never tried anything new.', v: false, s: 'Widely attributed. Original source not confirmed.', topics: ['Courage', 'Science'] },

    // Marie Curie
    { id: 'q5', p: 'curie', t: 'Nothing in life is to be feared, it is only to be understood.', v: false, s: 'Widely attributed. Original source not confirmed.', topics: ['Science', 'Courage'] },
    { id: 'q21', p: 'curie', t: 'Life is not easy for any of us. But what of that? We must have perseverance and above all confidence in ourselves.', v: true, s: 'Quoted in Madame Curie by her daughter Eve Curie, 1937', topics: ['Resilience'] },
    { id: 'q22', p: 'curie', t: 'One never notices what has been done; one can only see what remains to be done.', v: true, s: 'Letter to her brother Józef, 1894', topics: ['Science', 'Resilience'] },

    // Frida Kahlo
    { id: 'q6', p: 'kahlo', t: 'Feet, what do I need you for when I have wings to fly?', v: true, s: 'Her personal diary, 1953', topics: ['Art', 'Resilience'] },
    { id: 'q23', p: 'kahlo', t: 'I never painted dreams. I painted my own reality.', v: true, s: 'Quoted in Time magazine, 1953', topics: ['Art'] },
    { id: 'q24', p: 'kahlo', t: 'I paint myself because I am so often alone and because I am the subject I know best.', v: false, s: 'Widely attributed. Original source not confirmed.', topics: ['Art'] },

    // Maya Angelou
    { id: 'q7', p: 'angelou', t: 'There is no greater agony than bearing an untold story inside you.', v: true, s: 'I Know Why the Caged Bird Sings, 1969', topics: ['Art', 'Courage'] },
    { id: 'q8', p: 'angelou', t: 'If you don’t like something, change it. If you can’t change it, change your attitude.', v: true, s: 'Wouldn’t Take Nothing for My Journey Now, 1993', topics: ['Change', 'Resilience'] },
    { id: 'q9', p: 'angelou', t: 'We delight in the beauty of the butterfly, but rarely admit the changes it has gone through to achieve that beauty.', v: false, s: 'Widely attributed. Original source not confirmed.', topics: ['Change'] },
    { id: 'q25', p: 'angelou', t: 'You may encounter many defeats, but you must not be defeated.', v: false, s: 'Widely attributed to her interviews. Exact source not confirmed.', topics: ['Resilience', 'Courage'] },

    // Malala Yousafzai
    { id: 'q10', p: 'malala', t: 'One child, one teacher, one book, one pen can change the world.', v: true, s: 'Speech to the UN Youth Assembly, 2013', topics: ['Change', 'Courage'] },
    { id: 'q11', p: 'malala', t: 'We realize the importance of our voices only when we are silenced.', v: true, s: 'Speech to the UN Youth Assembly, 2013', topics: ['Courage', 'Leadership'] },
    { id: 'q26', p: 'malala', t: 'Let us pick up our books and our pens. They are our most powerful weapons.', v: true, s: 'Speech to the UN Youth Assembly, 2013', topics: ['Change'] },
    { id: 'q27', p: 'malala', t: 'I raise up my voice—not so I can shout, but so that those without a voice can be heard.', v: true, s: 'I Am Malala, 2013', topics: ['Courage', 'Leadership'] },

    // Michelle Obama
    { id: 'q12', p: 'mobama', t: 'When they go low, we go high.', v: true, s: 'Democratic National Convention speech, 2016', topics: ['Leadership', 'Courage'] },
    { id: 'q28', p: 'mobama', t: 'Success isn’t about how much money you make; it’s about the difference you make in people’s lives.', v: true, s: 'Democratic National Convention speech, 2012', topics: ['Leadership'] },
    { id: 'q29', p: 'mobama', t: 'Your story is what you have, what you will always have. It is something to own.', v: true, s: 'Becoming, 2018', topics: ['Courage'] },

    // Barack Obama
    { id: 'q13', p: 'bobama', t: 'Change will not come if we wait for some other person or some other time. We are the ones we’ve been waiting for.', v: true, s: 'Super Tuesday speech, Chicago, 2008', topics: ['Change', 'Leadership'] },
    { id: 'q30', p: 'bobama', t: 'There is not a liberal America and a conservative America—there is the United States of America.', v: true, s: 'Keynote address, Democratic National Convention, 2004', topics: ['Leadership'] },

    // Dolly Parton
    { id: 'q14', p: 'dolly', t: 'If you want the rainbow, you gotta put up with the rain.', v: false, s: 'Widely attributed. Original interview not confirmed.', topics: ['Resilience'] },
    { id: 'q31', p: 'dolly', t: 'Find out who you are and do it on purpose.', v: false, s: 'Widely attributed. Original interview not confirmed.', topics: ['Courage', 'Art'] },
    { id: 'q32', p: 'dolly', t: 'Don’t get so busy making a living that you forget to make a life.', v: false, s: 'Widely attributed. Original interview not confirmed.', topics: ['Change'] },

    // Greta Thunberg
    { id: 'q15', p: 'greta', t: 'You are never too small to make a difference.', v: true, s: 'Speech at the COP24 climate conference, Katowice, 2018', topics: ['Change', 'Courage'] },
    { id: 'q33', p: 'greta', t: 'I want you to act as if our house is on fire. Because it is.', v: true, s: 'Speech at the World Economic Forum, Davos, 2019', topics: ['Courage', 'Change'] },
    { id: 'q34', p: 'greta', t: 'You have stolen my dreams and my childhood with your empty words.', v: true, s: 'Speech at the UN Climate Action Summit, New York, 2019', topics: ['Courage', 'Leadership'] }
  ]
};
