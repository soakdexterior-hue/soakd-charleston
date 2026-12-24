// Word-for-word reviews from the Google listing. Never paraphrase or invent one.
export const ALL_REVIEWS = [
  { name: "Terry Jarocki", date: 'Google Review', text: "Very professional, friendly, and thorough. I highly recommend this company. The team is hardworking and honest. My windows have never looked better!" },
  { name: "Denis Brooks", date: 'Google Review', text: "Best results of any outside window cleaning EVER and I have lived here 26 years. Professional, prompt and would never use another company……by the way my home is 3 stories." },
  { name: "Ted Skinner", date: 'Google Review', text: "These guys are a force of nature and took my home from the mildew to shine in a day. Very polite and did my neighbors house and driveway after getting jealous of mine." },
  { name: "Dorothy Mohamed", date: 'Google Review', text: "I want to give a big thank you to Soakd for doing such a wonderful job pressure washing my house! They were professional, friendly, and easy to work with from start to finish. My house looks great, and I couldn’t be happier with the results. I highly recommend Soakd to anyone looking for quality service!" },
  { name: "Mason Lukowski", date: 'Google Review', text: "Soaked did an incredible job on my home here in Mount Pleasant. Crew showed up on time and were I have to say very efficient! I shared them with my neighbors and would highly recommend them!" },
  { name: "Dennis Baker", date: 'Google Review', text: "Great work, power washed my driveway and walk path. On time and the job was exceptional. Very professional, they texted me to reassure me that they were on the way and followed up p after the job was done. I have already had neighbors ask how to contact them. Thank You" },
  { name: "kathleen heinrich", date: 'Google Review', text: "Todd did a great job power washing on my exterior siding and concrete driveway! Prettiest house on the block now!" },
  { name: "Lynn Fabrizio", date: 'Google Review', text: "Todd did an excellent job on our window washing, and House power washing. Could not recommend these guys more.. they are polite, on time,  and do a thorough job for a good price." },
  { name: "Wendy Dieterlen", date: 'Google Review', text: "Todd and Jack did a great job. 2 story elevated home soft wash + cleaned all is the windows inside and outside, and pressure washed the driveway and pool deck. Looks like brand new! Definitely recommend them!" },
  { name: "Spencer Wiles", date: 'Google Review', text: "Cody did a fantastic job on my house, windows and gutters. Would definitely recommend" },
  { name: "Alan Richey", date: 'Google Review', text: "Jack and Aj did a great job cleaning our exterior windows here in mount pleasant. I will definitely use them again, our windows have never looked better!" },
  { name: "Searra Sawka", date: 'Google Review', text: "Quick and thorough work! Our patio looks brand new! Will definitely be using their services again in the future :)" },
];

/** Reviews by reviewer name, in the order asked for. */
export const pickReviews = (...names) =>
  names.map((name) => ALL_REVIEWS.find((r) => r.name === name));
