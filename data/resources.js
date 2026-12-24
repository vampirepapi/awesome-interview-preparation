// The one place to edit learning resources.
// The site reads this file directly; `node scripts/build.mjs` copies it into README.md.
// Fields: title, url, kind (course | video | article | repo | practice)
// Optional: note, paid, also (id of a second plan stage to show the link in)
window.RESOURCES = [
  {
    id: "java", name: "Java", weeks: [1, 7],
    groups: [
      { name: "Basics", items: [
        { title: "Java SE Programming", url: "https://www.udemy.com/course/java-se-programming/", kind: "course", paid: true },
        { title: "W3Schools Java tutorial", url: "https://www.w3schools.com/java/default.asp", kind: "article" },
        { title: "Javatpoint Java tutorial", url: "https://www.javatpoint.com/java-tutorial", kind: "article" },
        { title: "Java interview questions PDF", url: "https://github.com/in28minutes/JavaInterviewQuestionsAndAnswers/blob/master/JavaInterviewQuestions-UdemyCourse.pdf", kind: "repo", note: "Compilation of the most asked questions" },
        { title: "Java post on LinkedIn", url: "https://lnkd.in/dUNA6vsU", kind: "article" },
      ] },
      { name: "Collections", items: [
        { title: "Collection framework playlist", url: "https://youtube.com/playlist?list=PLd3UqWTnYXOkVR3OR9UZGyEt9RFUbaTMZ", kind: "video" },
      ] },
      { name: "Java 8", items: [
        { title: "Java 8 New Features in Simple Way", url: "https://www.udemy.com/course/java-8-new-features-in-simple-way/", kind: "course", paid: true },
        { title: "GeeksforGeeks Java 8 features", url: "https://www.geeksforgeeks.org/java-8-features/", kind: "article" },
      ] },
      { name: "JVM and modern Java", items: [
        { title: "Dev.java: getting to know the JVM", url: "https://dev.java/learn/jvm/", kind: "article", note: "Official" },
        { title: "Dev.java: JVM memory management and garbage collectors", url: "https://dev.java/learn/jvm/tool/garbage-collection/", kind: "article", note: "Official" },
        { title: "Dev.java tutorials", url: "https://dev.java/learn/", kind: "article", note: "Official. Covers newer features such as virtual threads" },
      ] },
    ],
  },
  {
    id: "databases", name: "SQL and databases", weeks: [11, 11],
    groups: [
      { name: "SQL", items: [
        { title: "SQLBolt", url: "https://sqlbolt.com/", kind: "practice", note: "Short interactive lessons, including joins" },
        { title: "Use The Index, Luke", url: "https://use-the-index-luke.com/", kind: "article", note: "Indexing explained for developers" },
        { title: "PostgreSQL docs: transaction isolation", url: "https://www.postgresql.org/docs/current/transaction-iso.html", kind: "article", note: "Official" },
      ] },
    ],
  },
  {
    id: "spring", name: "Spring and Spring Boot", weeks: [12, 15],
    groups: [
      { name: "Learn", items: [
        { title: "Spring Boot and Spring Framework Tutorial for Beginners", url: "https://www.udemy.com/course/spring-boot-and-spring-framework-tutorial-for-beginners/", kind: "course", paid: true },
        { title: "Spring Boot playlist", url: "https://youtube.com/playlist?list=PL0zysOflRCelmjxj-g4jLr3WKraSU_e8q", kind: "video" },
        { title: "Spring Security architecture", url: "https://docs.spring.io/spring-security/reference/servlet/architecture.html", kind: "article", note: "Official. How the filter chain works" },
        { title: "Spring Boot post on LinkedIn", url: "https://lnkd.in/gz2A5ih2", kind: "article" },
      ] },
      { name: "Interview questions", items: [
        { title: "Spring interview guide", url: "https://vampirepapi.hashnode.dev/series/spring-interview-guide", kind: "article", note: "Compilation of the most asked questions" },
        { title: "Spring Interview Questions and Answers", url: "https://www.udemy.com/course/spring-interview-questions-and-answers/", kind: "course", paid: true, note: "Important" },
      ] },
    ],
  },
  {
    id: "microservices", name: "Microservices, Kafka and Docker", weeks: [16, 16],
    groups: [
      { name: "Microservices", items: [
        { title: "Microservices.io patterns", url: "https://microservices.io/patterns/index.html", kind: "article", note: "Circuit breaker, saga, outbox and more" },
      ] },
      { name: "Tools", items: [
        { title: "Kafka introduction", url: "https://kafka.apache.org/intro/", kind: "article", note: "Official" },
        { title: "Docker: build and share a containerized app", url: "https://docs.docker.com/get-started/02_our_app", kind: "article", note: "Official" },
      ] },
    ],
  },
  {
    id: "dsa", name: "Data structures and algorithms", weeks: [17, 22],
    groups: [
      { name: "Where to start", items: [
        { title: "DSA starting guide on LinkedIn", url: "https://www.linkedin.com/feed/update/urn:li:activity:7215396273753874432/", kind: "article", note: "Great guide, can be your starting point too" },
        { title: "Interview strategy on LinkedIn", url: "https://www.linkedin.com/posts/revanthmurigipudi_interview-strategy-jobsearch-activity-6925695025636929536-jfUb/", kind: "article", note: "For when you're confused about where to start" },
        { title: "Algo Monster flowchart", url: "https://algo.monster/flowchart", kind: "article", note: "A flowchart for picking an approach to any DSA question" },
      ] },
      { name: "Learn and practise", items: [
        { title: "Striver's A2Z DSA course", url: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", kind: "practice" },
        { title: "NeetCode practice", url: "https://neetcode.io/practice", kind: "practice" },
        { title: "Hello Algo", url: "https://www.hello-algo.com/en/", kind: "article" },
        { title: "Backtracking and DP playlist", url: "https://www.youtube.com/playlist?list=PL_z_8CaSLPWekqhdCPmFohncHwz8TY2Go", kind: "video", note: "The one for backtracking and DP" },
        { title: "Awesome LeetCode Resources", url: "https://github.com/ashishps1/awesome-leetcode-resources", kind: "repo", note: "Give this a look at least once" },
      ] },
    ],
  },
  {
    id: "design", name: "System design", weeks: [23, 23],
    groups: [
      { name: "Low-level design", items: [
        { title: "SOLID principles and design patterns playlist", url: "https://youtube.com/playlist?list=PL6W8uoQQ2c61X_9e6Net0WdYZidm7zooW", kind: "video", also: "patterns", note: "Also useful for weeks 8 to 10" },
        { title: "LLD prep on LinkedIn", url: "https://www.linkedin.com/posts/revanthmurigipudi_lld-prep-revanth-murigipudi-activity-6926442005560532992-EJqt/", kind: "article", note: "Good if you're new to LLD" },
        { title: "Awesome Low Level Design", url: "https://github.com/ashishps1/awesome-low-level-design", kind: "repo" },
        { title: "LLD problems playlist", url: "https://www.youtube.com/playlist?list=PL12BCqE-Lp650Cg6FZW7SoZwN8Rw1WJI7", kind: "video", note: "LLD problems explained simply" },
        { title: "Low-level design post on LinkedIn", url: "https://lnkd.in/dJkgzKxf", kind: "article" },
      ] },
      { name: "High-level design", items: [
        { title: "System design starting guide on LinkedIn", url: "https://www.linkedin.com/feed/update/urn:li:activity:7215396273753874432/", kind: "article", note: "Check this if you don't know where to begin" },
        { title: "HLD prep on LinkedIn", url: "https://www.linkedin.com/posts/revanthmurigipudi_system-design-interview-prep-notes-revanth-activity-6926059623439372288-xDed/", kind: "article", note: "Good if you're new to HLD" },
        { title: "System design books", url: "https://github.com/vampirepapi/system-design-guide/tree/main/books", kind: "repo", note: "Great ones if you love reading" },
        { title: "High-level design post on LinkedIn", url: "https://lnkd.in/d8eDwYVA", kind: "article" },
      ] },
    ],
  },
  {
    id: "interview", name: "Behavioral and general", weeks: [23, 24],
    groups: [
      { name: "Behavioral", items: [
        { title: "Awesome Behavioral Interviews", url: "https://github.com/ashishps1/awesome-behavioral-interviews", kind: "repo" },
      ] },
      { name: "General", items: [
        { title: "Awesome Interview Questions", url: "https://github.com/DopplerHQ/awesome-interview-questions", kind: "repo", note: "Most asked questions for Java, Python and many more" },
        { title: "Developer roadmaps", url: "https://roadmap.sh/", kind: "article" },
      ] },
    ],
  },
];
