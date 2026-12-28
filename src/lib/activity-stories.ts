import type { PortableTextBlock } from "@portabletext/types";

/** Turns paragraphs into the rich text that activity pages render.
    `**text**` becomes bold and `*text*` becomes italic. */
function story(paragraphs: string[]): PortableTextBlock[] {
  return paragraphs.map((paragraph, i) => ({
    _type: "block",
    _key: `p${i}`,
    style: "normal",
    markDefs: [],
    children: paragraph
      .split(/(\*\*[^*]+\*\*|\*[^*]+\*)/)
      .filter(Boolean)
      .map((part, j) => {
        const mark = part.startsWith("**")
          ? "strong"
          : part.startsWith("*")
            ? "em"
            : undefined;
        return {
          _type: "span",
          _key: `p${i}s${j}`,
          text: mark ? part.replace(/^\*+|\*+$/g, "") : part,
          marks: mark ? [mark] : [],
        };
      }),
  }));
}

/** "The story behind it" for each activity, keyed by slug. */
export const activityStories = {
  "a-place-to-start-building": story([
    "We ran a community outreach for kids to teach them the basics of AI. Most people use AI tools without really knowing what's going on behind them, so we walked them through how it works, even getting into the difference between machine learning and deep learning. We also showed them how to spot AI-generated media since that's pretty much everywhere now.",
    "So it wouldn't just feel like a long lecture, we had them try vibecoding using Lovable. Watching them actually put together their own projects by the end of it was honestly the best part of the day.",
  ]),
  "connecting-curious-minds": story([
    'For our tech talk, "Unveiling the Dark Web and Its Cyber Mysteries", we picked a topic people hear about all the time but don\'t really understand. We went over what the dark web actually is, where it sits on the internet, how people even get to it, and what kind of stuff is actually in there.',
    "It wasn't meant to be some scary cybersecurity lecture. Just an open discussion for anyone who's curious about how the deeper parts of the web work.",
  ]),
  "an-idea-worth-building": story([
    "We haven't run a big build event or hackathon yet, so we're not going to pretend we have. Right now the Augustinian Developer Society is focused on growing the community and setting up more talks, workshops, and outreach around digital and AI literacy.",
    "If you're into tech or just want to learn and help out with future events, message us on our socials. We're always looking for more people to build with.",
  ]),
  "technology-for-the-community": story([
    "Artificial intelligence is becoming a familiar part of everyday life. From generating content and answering questions to recommending information across digital platforms, AI tools are changing how people interact with and consume information. While these developments offer new opportunities, they also introduce challenges that make it increasingly important to understand the information we encounter online.",
    "Through *Digital Bayan: Understanding the Implications of AI on Media and Information Literacy*, the Augustinian Developer Society (ADS-USA) highlights the relationship between artificial intelligence and media and information literacy. The initiative aims to create awareness of how AI influences the digital information environment and why people need to approach online content with greater attention and understanding.",
    "One of the important considerations surrounding AI is the way it affects the creation and distribution of information. AI-generated content can make information easier to produce and access, but it can also make it more difficult to distinguish reliable material from misleading or inaccurate content. Images, videos, written articles, and other forms of digital media can now be generated or modified using AI, making it necessary for users to look beyond what they see on their screens.",
    "This makes media and information literacy more relevant than ever. Being digitally literate involves more than knowing how to use applications or navigate websites. It also means evaluating sources, checking information, recognizing possible biases, and understanding the technology behind the content being shared. These skills help individuals make informed decisions and become more responsible participants in digital spaces.",
    "Community outreach plays an important role in making these conversations accessible beyond the usual academic environment. By bringing discussions about artificial intelligence and information literacy into the community, the initiative recognizes that understanding emerging technologies should not be limited to those studying or working in the technology field. Everyone who accesses and shares information has a role in developing a more informed digital community.",
    "Ultimately, *Digital Bayan* emphasizes that as technology continues to change the way information reaches people, the ability to think critically must develop alongside it. Understanding AI is not only about learning what it can do, but also recognizing its limitations, considering its implications, and using it responsibly.",
  ]),
  "big-ideas-built-together": story([
    "As cities continue to expand, the increasing presence of concrete structures, roads, and other built environments brings another challenge: rising urban temperatures. This phenomenon, commonly known as the Urban Heat Island (UHI) effect, occurs when urban areas become warmer than their surrounding rural environments due to the concentration of heat-absorbing surfaces and limited vegetation. In the Philippines, where high temperatures and changing climate conditions already pose concerns, understanding where urban heat is concentrated is an important step toward building safer and more resilient communities.",
    "Addressing this concern, a team of Augustinian students developed *Urban Heat Index Monitoring*, an AI-powered project that earned a place among the Top 10 entries at the AI Fest Hackathon 2025. The project explored how artificial intelligence and satellite imagery could be used to identify urban heat zones and support better environmental and city planning decisions, with Iloilo City as its primary focus.",
    "The proposed system uses thermal infrared satellite imagery to generate Land Surface Temperature (LST) maps, allowing users to visualize how heat is distributed across different areas of the city. Alongside this, AI-based image classification analyzes multispectral satellite imagery to distinguish between different land cover types, including buildings, roads, vegetation, and bodies of water. By combining these datasets, the system aims to identify locations where high surface temperatures coincide with limited green spaces.",
    "One of the project's central features is its Urban Heat Zone Mapping and Visualization, which presents temperature patterns across the city. It also includes an Urban Heat Stress Points Map, designed to highlight areas that may require attention due to elevated surface temperatures and insufficient vegetation. Based on these findings, the proposed system can suggest possible green infrastructure interventions, such as rooftop gardens, additional tree planting, and other forms of urban greening.",
    "Behind the system is a combination of geospatial tools and artificial intelligence technologies. Google Earth Engine and ArcGIS Pro support the processing and analysis of satellite data, while TensorFlow and Keras provide the development environment for its AI components. The team also identified U-Net as the image segmentation algorithm for land cover classification. For the proposed application, Flutter serves as the front-end development framework, Firebase provides cloud infrastructure, and Figma supports the interface design process.",
    "Beyond identifying heat-prone locations, the project considers how its findings could be useful to organizations involved in long-term development and urban planning. Potential users include government agencies such as the National Economic and Development Authority (NEDA), city planning offices, disaster risk reduction offices, and architects and designers. By presenting environmental data in a more accessible and visual format, the system aims to help decision-makers identify areas where green infrastructure could make a difference.",
    "The project was developed by **John Jessienel Arquesola, Ralph Danielle Dela Cruz, Kent Minique, Rey Jane Andrada, and Glaiza Salvaloza**. Their work demonstrates how artificial intelligence can be explored beyond conventional applications, particularly in addressing environmental concerns that directly affect communities.",
    "Earning a place among the Top 10 entries at AI Fest Hackathon 2025 marks an important achievement for the team. More importantly, *Urban Heat Index Monitoring* presents an example of how technology, environmental awareness, and practical problem-solving can come together. By exploring the use of AI in understanding urban heat, the project highlights the potential of student-led innovation to contribute to more informed planning and more sustainable cities.",
  ]),
  "learning-beyond-campus": story([
    "Learning does not stop within the four walls of a classroom. While academic activities provide students with foundational knowledge and skills, opportunities outside the university offer a different perspective on how these are applied, shared, and developed in real-world settings.",
    "External participation allows students to engage with communities, organizations, institutions, and professionals beyond their immediate academic environment. Through conferences, competitions, seminars, workshops, and other industry-related activities, participants are exposed to different ideas, experiences, and approaches that broaden their understanding of their chosen fields.",
    "Being part of these activities also creates opportunities to build connections with individuals who share similar interests and goals. Interacting with other students, developers, professionals, and organizations encourages the exchange of knowledge and opens possibilities for future collaborations. These experiences can also introduce participants to emerging technologies, industry practices, and opportunities they may not regularly encounter in their academic setting.",
    "Beyond gaining technical knowledge, representing an organization in external activities also involves responsibility and active participation. It allows students to bring their perspectives into wider discussions while carrying the experiences and insights they gain back to their own community.",
    "For the Augustinian Developer Society (ADS-USA), external participation is an avenue for continuous learning, collaboration, and engagement beyond campus. It recognizes the value of being part of a larger community where knowledge is shared, ideas are explored, and opportunities for growth extend beyond familiar spaces.",
    "Ultimately, learning beyond campus is about remaining open to experiences that challenge existing perspectives and introduce new possibilities. Every event attended, connection made, and idea encountered contributes to a broader understanding of the field and the many ways students can take part in it.",
  ]),
  "unveiling-the-dark-web": story([
    "The internet offers countless opportunities to learn, communicate, and access information. However, not everything within it is visible or easily understood. Beyond the websites and platforms people commonly use lies a less familiar part of the internet known as the Dark Web, an environment often associated with anonymity, illegal activities, and various cybersecurity concerns.",
    "To help students better understand this side of the digital world, the Augustinian Developer Society (ADS-USA) organized *Unveiling the Dark Web and Its Cyber Mysteries* on March 6, 2025, at the 7th Floor Function Room of the CPMT Building, University of San Agustin. The workshop aimed to introduce participants to the realities of the Dark Web while raising awareness about modern cybercrimes and the importance of personal digital security.",
    "Rather than encouraging exploration or participation in potentially harmful online spaces, the program focused on education and prevention. It provided an opportunity for students to become more familiar with the risks present in the digital environment and understand why awareness plays an important role in protecting personal information, online accounts, and digital identities.",
    "The discussion also highlighted a concern that extends beyond technical knowledge: staying safe online requires more than simply knowing how to use technology. It involves recognizing potential threats, making informed decisions, and understanding the possible consequences of careless online activity. As digital platforms continue to become part of everyday life, these skills are increasingly important for students, regardless of their academic background or level of technical experience.",
    "Through initiatives like this, ADS-USA recognizes that being part of the technology community also means understanding its responsibilities. Learning about cybersecurity is not limited to developers or IT professionals. It is relevant to anyone who uses the internet and wants to navigate the digital world more safely.",
    "Ultimately, understanding the unseen parts of the internet begins with knowing what risks exist and how to respond to them. By bringing cybersecurity awareness into the learning environment, the workshop encouraged students to look beyond everyday internet use and become more conscious of the choices they make online.",
  ]),
  "tech-talk": story([
    "Technology continues to influence the way people live, communicate, and approach everyday challenges. With new developments emerging across different fields, staying informed and understanding these changes have become increasingly valuable, especially for students preparing to enter an industry that continues to evolve.",
    "Tech talks provide an opportunity to explore these developments through discussions, presentations, and shared experiences. They bring attention to topics that go beyond technical concepts, allowing participants to understand how technology is applied in different industries, how new ideas take shape, and what challenges come with technological progress.",
    "More than simply presenting information, these sessions encourage curiosity and critical thinking. They give participants the chance to hear different viewpoints, ask questions, and consider ideas from perspectives they may not have encountered before. Discussions can also help bridge the gap between academic knowledge and practical experiences by introducing insights from people with different backgrounds and areas of expertise.",
    "Whether the subject involves software development, cybersecurity, artificial intelligence, digital innovation, or other areas of the technology field, each conversation offers an opportunity to learn something new. Participants are not expected to have extensive technical knowledge to take part. An interest in understanding the subject and willingness to engage in discussion are enough to make the experience worthwhile.",
    "Ultimately, tech talks create room for knowledge to be shared and ideas to be explored. They recognize that learning does not happen through formal instruction alone, but also through conversations, questions, and exposure to perspectives that challenge the way people understand the world around them.",
  ]),
  hackathon: story([
    "Ideas can offer new ways of looking at problems, but turning those ideas into something useful requires planning, experimentation, and collaboration. In technology, this process often involves bringing different skills and perspectives together to develop solutions that respond to actual needs.",
    "Hackathons provide an environment where participants can experience this process firsthand. Through time-bound challenges, individuals or teams are encouraged to identify problems, develop concepts, and transform their ideas into working prototypes. These activities often bring together students with different strengths, allowing them to contribute through programming, design, research, project planning, and other areas of development.",
    "More than a competition, a hackathon is an opportunity to learn through building. Participants are challenged to think critically, manage their time, make decisions, and adapt when their initial approaches do not work as expected. The process encourages experimentation and allows participants to understand that developing a solution often involves testing ideas, identifying limitations, and making improvements along the way.",
    "Collaboration also plays an important role. Working with others exposes participants to different approaches to problem-solving and helps them recognize how individual skills can contribute to a larger goal. It also creates an environment where ideas can be challenged, improved, and developed through shared effort.",
    "At its core, a hackathon is about putting knowledge into practice. It gives students the chance to move beyond theoretical understanding and experience the process of creating something with purpose. Whether an idea becomes a prototype or develops into a larger project, the experience offers valuable lessons in innovation, teamwork, and the practical application of technology.",
  ]),
};
