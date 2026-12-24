// Generated from resources/interview_plan.md by scripts/build.mjs. Do not edit.
window.PLAN = [
 {
  "n": 1,
  "title": "Java Basics & OOP Intro",
  "tasks": [
   {
    "id": "d1",
    "day": 1,
    "text": "Environment Setup (JDK, IDE), Basic Syntax, Data Types, Variables, Operators."
   },
   {
    "id": "d2",
    "day": 2,
    "text": "Control Flow (if/else, switch, loops). Practice: Simple calculation programs."
   },
   {
    "id": "d3",
    "day": 3,
    "text": "Intro to OOP: Classes, Objects, Constructors, `this` keyword."
   },
   {
    "id": "d4",
    "day": 4,
    "text": "OOP Pillars: Encapsulation (Getters/Setters, Access Modifiers)."
   },
   {
    "id": "d5",
    "day": 5,
    "text": "OOP Pillars: Inheritance (IS-A), `super` keyword, Method Overriding."
   },
   {
    "id": "w1-weekend-1",
    "group": "weekend",
    "text": "Review Week 1 concepts."
   },
   {
    "id": "w1-weekend-2",
    "group": "weekend",
    "text": "Solve 5-10 basic Java problems (e.g., HackerRank Java)."
   },
   {
    "id": "w1-weekend-3",
    "group": "weekend",
    "text": "Explain OOP concepts aloud."
   }
  ]
 },
 {
  "n": 2,
  "title": "OOP Deep Dive & Core APIs",
  "tasks": [
   {
    "id": "d6",
    "day": 6,
    "text": "OOP Pillars: Polymorphism (Overloading vs. Overriding), `final` keyword."
   },
   {
    "id": "d7",
    "day": 7,
    "text": "OOP Pillars: Abstraction (Abstract Classes, Interfaces)."
   },
   {
    "id": "d8",
    "day": 8,
    "text": "Packages, Static keyword (variables, methods, blocks, classes)."
   },
   {
    "id": "d9",
    "day": 9,
    "text": "Exception Handling (try-catch-finally, throw, throws, checked vs. unchecked), Custom Exceptions."
   },
   {
    "id": "d10",
    "day": 10,
    "text": "String class (`String`, `StringBuilder`, `StringBuffer`), Immutability."
   },
   {
    "id": "w2-weekend-1",
    "group": "weekend",
    "text": "Review Week 2 concepts."
   },
   {
    "id": "w2-weekend-2",
    "group": "weekend",
    "text": "Practice exception handling scenarios."
   },
   {
    "id": "w2-weekend-3",
    "group": "weekend",
    "text": "Solve String manipulation problems."
   },
   {
    "id": "w2-weekend-4",
    "group": "weekend",
    "text": "Refactor a simple program using OOP principles learned."
   }
  ]
 },
 {
  "n": 3,
  "title": "Collections Framework",
  "tasks": [
   {
    "id": "d11",
    "day": 11,
    "text": "Collections Hierarchy, `Iterable`, `Collection`. `List` (`ArrayList`, `LinkedList`), Operations, Use Cases."
   },
   {
    "id": "d12",
    "day": 12,
    "text": "`Set` (`HashSet`, `LinkedHashSet`, `TreeSet`), Internal working (Hashing basics)."
   },
   {
    "id": "d13",
    "day": 13,
    "text": "`Map` (`HashMap`, `LinkedHashMap`, `TreeMap`), Internal working."
   },
   {
    "id": "d14",
    "day": 14,
    "text": "`equals()` and `hashCode()` contract. Importance for Collections."
   },
   {
    "id": "d15",
    "day": 15,
    "text": "Iterators, `Comparable` vs `Comparator`. Sorting Collections (`Collections.sort`)."
   },
   {
    "id": "w3-weekend-1",
    "group": "weekend",
    "text": "Review Collections Framework concepts."
   },
   {
    "id": "w3-weekend-2",
    "group": "weekend",
    "text": "Implement programs using List, Set, Map."
   },
   {
    "id": "w3-weekend-3",
    "group": "weekend",
    "text": "Solve problems involving searching/sorting elements in collections."
   },
   {
    "id": "w3-weekend-4",
    "group": "weekend",
    "text": "Understand and explain `equals()`/`hashCode()` contract."
   }
  ]
 },
 {
  "n": 4,
  "title": "Java 8 Features (Part 1)",
  "tasks": [
   {
    "id": "d16",
    "day": 16,
    "text": "Functional Interfaces (`@FunctionalInterface`), Lambda Expressions (Syntax, Usage)."
   },
   {
    "id": "d17",
    "day": 17,
    "text": "Method References (Different types: static, instance, constructor)."
   },
   {
    "id": "d18",
    "day": 18,
    "text": "`Stream` API Intro: Creating Streams (from Collections, Arrays, etc.), Intermediate vs. Terminal operations."
   },
   {
    "id": "d19",
    "day": 19,
    "text": "`Stream` API: `filter()`, `map()`, `forEach()`. Practice transforming and filtering collections."
   },
   {
    "id": "d20",
    "day": 20,
    "text": "`Stream` API: `collect()` (toList, toSet, toMap), `sorted()`, `distinct()`. Practice aggregation."
   },
   {
    "id": "w4-weekend-1",
    "group": "weekend",
    "text": "Review Java 8 Lambda, Method References, basic Stream operations."
   },
   {
    "id": "w4-weekend-2",
    "group": "weekend",
    "text": "Refactor previous collection-based code using Lambdas and Streams."
   },
   {
    "id": "w4-weekend-3",
    "group": "weekend",
    "text": "Solve stream-based coding challenges (focus on logic)."
   }
  ]
 },
 {
  "n": 5,
  "title": "Java 8 Features (Part 2) & Concurrency Intro",
  "tasks": [
   {
    "id": "d21",
    "day": 21,
    "text": "`Stream` API: `reduce()`, `flatMap()`, `limit()`, `skip()`, `groupingBy`, `partitioningBy`."
   },
   {
    "id": "d22",
    "day": 22,
    "text": "Primitive Streams (`IntStream`, `LongStream`, `DoubleStream`) and their specific operations."
   },
   {
    "id": "d23",
    "day": 23,
    "text": "`Optional` Class: Creating Optionals, `isPresent()`, `get()`, `orElse()`, `orElseGet()`, `map()`, `flatMap()`. Handling nulls effectively."
   },
   {
    "id": "d24",
    "day": 24,
    "text": "`Default` and `Static` methods in Interfaces. New Date/Time API (`LocalDate`, `LocalTime`, `LocalDateTime`, `Duration`, `Period`)."
   },
   {
    "id": "d25",
    "day": 25,
    "text": "Intro to Multithreading: `Thread` class vs. `Runnable` interface. Thread lifecycle. Basic Synchronization (`synchronized` methods/blocks), race conditions."
   },
   {
    "id": "w5-weekend-1",
    "group": "weekend",
    "text": "Review advanced Streams, Optional, Date/Time API, Concurrency basics."
   },
   {
    "id": "w5-weekend-2",
    "group": "weekend",
    "text": "Solve more complex stream problems (grouping, flatMapping)."
   },
   {
    "id": "w5-weekend-3",
    "group": "weekend",
    "text": "Write simple multi-threaded programs demonstrating race conditions and synchronized solutions."
   }
  ]
 },
 {
  "n": 6,
  "title": "Advanced Java & Concurrency",
  "tasks": [
   {
    "id": "d26",
    "day": 26,
    "text": "More Concurrency: `volatile` keyword (visibility). Atomic variables (`AtomicInteger`, `AtomicBoolean`, etc.)."
   },
   {
    "id": "d27",
    "day": 27,
    "text": "Executor Framework (`ExecutorService`, `Executors` factory methods, `ThreadPoolExecutor`, `Callable`, `Future`). Submitting tasks."
   },
   {
    "id": "d28",
    "day": 28,
    "text": "Concurrent Collections (`ConcurrentHashMap`, `CopyOnWriteArrayList`, `BlockingQueue`). Use cases."
   },
   {
    "id": "d29",
    "day": 29,
    "text": "Generics: Type parameters, Type Erasure concept, Wildcards (`? extends T`, `? super T`). Generic methods and classes."
   },
   {
    "id": "d30",
    "day": 30,
    "text": "Basic I/O: `File`, `InputStream`/`OutputStream`, `Reader`/`Writer`, `BufferedReader`/`Writer`. Try-with-resources statement. NIO basics (Channels, Buffers - conceptual understanding)."
   },
   {
    "id": "w6-weekend-1",
    "group": "weekend",
    "text": "Review advanced Concurrency topics (Executors, Concurrent Collections, volatile, Atomic types)."
   },
   {
    "id": "w6-weekend-2",
    "group": "weekend",
    "text": "Review Generics and Wildcards."
   },
   {
    "id": "w6-weekend-3",
    "group": "weekend",
    "text": "Review Basic I/O and Try-with-resources."
   },
   {
    "id": "w6-weekend-4",
    "group": "weekend",
    "text": "Practice using ExecutorService for simple tasks."
   }
  ]
 },
 {
  "n": 7,
  "title": "SOLID Principles (Part 1)",
  "tasks": [
   {
    "id": "d31",
    "day": 31,
    "text": "Introduction to SOLID Principles. Why they matter for maintainable and scalable code."
   },
   {
    "id": "d32",
    "day": 32,
    "text": "**S**ingle Responsibility Principle (SRP). Define, understand examples, identify violations."
   },
   {
    "id": "d33",
    "day": 33,
    "text": "Practice SRP: Refactor simple Java classes to adhere to SRP. Discuss scenarios."
   },
   {
    "id": "d34",
    "day": 34,
    "text": "**O**pen/Closed Principle (OCP). Define, understand role of abstraction/polymorphism."
   },
   {
    "id": "d35",
    "day": 35,
    "text": "Practice OCP: Implement examples using interfaces/abstract classes to allow extension without modification (e.g., different notification types)."
   },
   {
    "id": "w7-weekend-1",
    "group": "weekend",
    "text": "Review SRP & OCP in depth."
   },
   {
    "id": "w7-weekend-2",
    "group": "weekend",
    "text": "Find examples/violations in standard Java libraries or small code snippets."
   },
   {
    "id": "w7-weekend-3",
    "group": "weekend",
    "text": "Practice refactoring small examples to adhere to SRP/OCP. Explain the benefits."
   }
  ]
 },
 {
  "n": 8,
  "title": "SOLID Principles (Part 2)",
  "tasks": [
   {
    "id": "d36",
    "day": 36,
    "text": "**L**iskov Substitution Principle (LSP). Define, understand the \"is-a\" contract strictly. Common violations (e.g., throwing unexpected exceptions)."
   },
   {
    "id": "d37",
    "day": 37,
    "text": "Practice LSP: Analyze examples, discuss why certain inheritance hierarchies violate LSP."
   },
   {
    "id": "d38",
    "day": 38,
    "text": "**I**nterface Segregation Principle (ISP). Define, benefits of smaller, client-specific interfaces over large, monolithic ones."
   },
   {
    "id": "d39",
    "day": 39,
    "text": "**D**ependency Inversion Principle (DIP). Define, depend on abstractions, not concretions. Relation to IoC/DI frameworks (like Spring)."
   },
   {
    "id": "d40",
    "day": 40,
    "text": "SOLID Principles Review: Discuss how all 5 principles work together. Analyze a slightly larger code example for overall SOLID adherence. Discuss trade-offs."
   },
   {
    "id": "w8-weekend-1",
    "group": "weekend",
    "text": "Review LSP, ISP, DIP thoroughly."
   },
   {
    "id": "w8-weekend-2",
    "group": "weekend",
    "text": "Review all 5 SOLID principles together."
   },
   {
    "id": "w8-weekend-3",
    "group": "weekend",
    "text": "Analyze code snippets online or from personal projects for SOLID violations and suggest improvements. Explain the \"why\" behind each principle."
   }
  ]
 },
 {
  "n": 9,
  "title": "Creational Patterns",
  "tasks": [
   {
    "id": "d41",
    "day": 41,
    "text": "Intro to Design Patterns: Purpose, Benefits. Categories (Creational, Structural, Behavioral)."
   },
   {
    "id": "d42",
    "day": 42,
    "text": "Singleton Pattern: Different implementations (eager, lazy, static block, enum), thread safety considerations, use cases, drawbacks."
   },
   {
    "id": "d43",
    "day": 43,
    "text": "Factory Method Pattern: Define, structure, use cases (defer instantiation to subclasses), implementation."
   },
   {
    "id": "d44",
    "day": 44,
    "text": "Abstract Factory Pattern: Define, structure, use cases (families of related objects), implementation, compare with Factory Method."
   },
   {
    "id": "d45",
    "day": 45,
    "text": "Builder Pattern: Define, Effective Java approach (static nested builder), use cases (complex object construction, immutability)."
   },
   {
    "id": "w9-weekend-1",
    "group": "weekend",
    "text": "Review Singleton, Factory Method, Abstract Factory, Builder patterns."
   },
   {
    "id": "w9-weekend-2",
    "group": "weekend",
    "text": "Implement simple examples for each pattern."
   },
   {
    "id": "w9-weekend-3",
    "group": "weekend",
    "text": "Identify scenarios from experience or libraries where each pattern might be used."
   }
  ]
 },
 {
  "n": 10,
  "title": "Structural Patterns (Part 1)",
  "tasks": [
   {
    "id": "d46",
    "day": 46,
    "text": "Adapter Pattern: Define, purpose (making incompatible interfaces work together)."
   },
   {
    "id": "d47",
    "day": 47,
    "text": "Adapter Pattern Implementation: Object Adapter (composition) vs Class Adapter (inheritance - less common in Java). Examples."
   },
   {
    "id": "d48",
    "day": 48,
    "text": "Decorator Pattern: Define, purpose (adding responsibilities dynamically without subclassing)."
   },
   {
    "id": "d49",
    "day": 49,
    "text": "Decorator Pattern Implementation: Structure, discuss Java I/O (`BufferedReader(new FileReader(...))`) as an example."
   },
   {
    "id": "d50",
    "day": 50,
    "text": "Facade Pattern: Define, purpose (providing a simplified interface to a complex subsystem). Implementation."
   },
   {
    "id": "w10-weekend-1",
    "group": "weekend",
    "text": "Review Adapter, Decorator, Facade patterns."
   },
   {
    "id": "w10-weekend-2",
    "group": "weekend",
    "text": "Implement simple examples for each."
   },
   {
    "id": "w10-weekend-3",
    "group": "weekend",
    "text": "Compare Decorator vs Inheritance for adding functionality. Discuss Facade benefits."
   }
  ]
 },
 {
  "n": 11,
  "title": "Structural Patterns (Part 2) & Behavioral Patterns (Part 1)",
  "tasks": [
   {
    "id": "d51",
    "day": 51,
    "text": "Proxy Pattern: Define, purpose (controlling access to an object), types (virtual, protection, remote - conceptual)."
   },
   {
    "id": "d52",
    "day": 52,
    "text": "Composite Pattern: Define, purpose (treating individual objects and compositions uniformly - tree structures). Implementation."
   },
   {
    "id": "d53",
    "day": 53,
    "text": "Introduction to Behavioral Patterns: Focus on communication and assignment of responsibilities between objects."
   },
   {
    "id": "d54",
    "day": 54,
    "text": "Strategy Pattern: Define, purpose (defining a family of algorithms, encapsulating each, making them interchangeable)."
   },
   {
    "id": "d55",
    "day": 55,
    "text": "Strategy Pattern Implementation: Structure, relationship to OCP. Example (e.g., different sorting strategies)."
   },
   {
    "id": "w11-weekend-1",
    "group": "weekend",
    "text": "Review Proxy, Composite, Strategy patterns."
   },
   {
    "id": "w11-weekend-2",
    "group": "weekend",
    "text": "Implement examples."
   },
   {
    "id": "w11-weekend-3",
    "group": "weekend",
    "text": "Think about how Strategy differs from simple conditional logic or Template Method (preview)."
   }
  ]
 },
 {
  "n": 12,
  "title": "Behavioral Patterns (Part 2)",
  "tasks": [
   {
    "id": "d56",
    "day": 56,
    "text": "Observer Pattern: Define, purpose (one-to-many dependency, automatic notification)."
   },
   {
    "id": "d57",
    "day": 57,
    "text": "Observer Pattern Implementation: Structure (Subject, Observer interfaces), examples (event listeners in GUIs, message queues conceptually)."
   },
   {
    "id": "d58",
    "day": 58,
    "text": "Template Method Pattern: Define, purpose (defining algorithm skeleton, deferring steps to subclasses)."
   },
   {
    "id": "d59",
    "day": 59,
    "text": "Template Method Implementation: Structure (abstract class with template method and abstract/hook methods). Contrast with Strategy."
   },
   {
    "id": "d60",
    "day": 60,
    "text": "Command Pattern (Optional but common): Define, purpose (encapsulating a request as an object). Structure."
   },
   {
    "id": "w12-weekend-1",
    "group": "weekend",
    "text": "Review Observer, Template Method, Command patterns."
   },
   {
    "id": "w12-weekend-2",
    "group": "weekend",
    "text": "Implement examples."
   },
   {
    "id": "w12-weekend-3",
    "group": "weekend",
    "text": "Revisit all patterns covered so far - make flashcards or notes summarizing purpose and structure."
   }
  ]
 },
 {
  "n": 13,
  "title": "Spring Framework & Spring Boot Introduction",
  "tasks": [
   {
    "id": "d61",
    "day": 61,
    "text": "Why Spring? Core Concepts: Inversion of Control (IoC) Container, Dependency Injection (DI). Benefits."
   },
   {
    "id": "d62",
    "day": 62,
    "text": "Spring Boot Introduction: Goals (convention over configuration), Auto-configuration, Starters. Set up a project (Spring Initializr, Maven/Gradle basics). Project Structure."
   },
   {
    "id": "d63",
    "day": 63,
    "text": "Spring Core Annotations: `@Component`, `@Service`, `@Repository`, `@Configuration`. Component Scanning (`@ComponentScan`)."
   },
   {
    "id": "d64",
    "day": 64,
    "text": "Dependency Injection: `@Autowired`. Constructor Injection (preferred) vs. Setter/Field Injection. Qualifiers (`@Qualifier`, `@Primary`)."
   },
   {
    "id": "d65",
    "day": 65,
    "text": "Spring Bean Lifecycle (conceptual understanding: instantiation, population, initialization, destruction). Bean Scopes (`singleton`, `prototype`, `request`, `session`)."
   },
   {
    "id": "w13-weekend-1",
    "group": "weekend",
    "text": "Review Spring Core concepts (IoC, DI)."
   },
   {
    "id": "w13-weekend-2",
    "group": "weekend",
    "text": "Review Spring annotations (`@Component` hierarchy, `@Autowired`, `@Qualifier`, `@Primary`)."
   },
   {
    "id": "w13-weekend-3",
    "group": "weekend",
    "text": "Set up a simple Spring Boot \"Hello World\" project."
   },
   {
    "id": "w13-weekend-4",
    "group": "weekend",
    "text": "Practice DI with different annotations and injection types (constructor, setter)."
   }
  ]
 },
 {
  "n": 14,
  "title": "Spring Boot Web (REST APIs)",
  "tasks": [
   {
    "id": "d66",
    "day": 66,
    "text": "Intro to Spring MVC. Role of `DispatcherServlet`. Request lifecycle (conceptual understanding)."
   },
   {
    "id": "d67",
    "day": 67,
    "text": "Building REST Controllers: `@RestController` (combines `@Controller` and `@ResponseBody`). `@RequestMapping` (class/method level)."
   },
   {
    "id": "d68",
    "day": 68,
    "text": "Handling HTTP Methods: `@GetMapping`, `@PostMapping`, `@PutMapping`, `@DeleteMapping`."
   },
   {
    "id": "d69",
    "day": 69,
    "text": "Request Handling: Extracting data using `@PathVariable`, `@RequestParam`, `@RequestBody`. Automatic JSON conversion (Jackson)."
   },
   {
    "id": "d70",
    "day": 70,
    "text": "Response Handling: Returning data (POJOs automatically converted to JSON). Setting Response Status (`@ResponseStatus`, `ResponseEntity`). Basic Error Handling (`@ResponseStatus` on exceptions)."
   },
   {
    "id": "w14-weekend-1",
    "group": "weekend",
    "text": "Build a simple REST API (e.g., managing a list of Tasks/Notes in memory)."
   },
   {
    "id": "w14-weekend-2",
    "group": "weekend",
    "text": "Implement GET (all, by ID), POST, PUT, DELETE endpoints."
   },
   {
    "id": "w14-weekend-3",
    "group": "weekend",
    "text": "Practice using `@PathVariable`, `@RequestParam`, `@RequestBody`."
   },
   {
    "id": "w14-weekend-4",
    "group": "weekend",
    "text": "Test endpoints using Postman or curl."
   }
  ]
 },
 {
  "n": 15,
  "title": "Spring Data JPA",
  "tasks": [
   {
    "id": "d71",
    "day": 71,
    "text": "Intro to ORM (Object-Relational Mapping) & JPA (Java Persistence API). Configure `application.properties`/`yml` for database connection (start with H2 in-memory)."
   },
   {
    "id": "d72",
    "day": 72,
    "text": "Entities: `@Entity` annotation. Primary Keys: `@Id`, `@GeneratedValue`. Basic column mapping: `@Column`."
   },
   {
    "id": "d73",
    "day": 73,
    "text": "Spring Data Repositories: `JpaRepository` interface. Basic CRUD operations out-of-the-box (`save()`, `findById()`, `findAll()`, `deleteById()`)."
   },
   {
    "id": "d74",
    "day": 74,
    "text": "Derived Query Methods: Creating queries automatically from method names (e.g., `findByTitle(String title)`, `findByStatusAndPriority(...)`)."
   },
   {
    "id": "d75",
    "day": 75,
    "text": "Custom Queries: `@Query` annotation for writing custom JPQL (Java Persistence Query Language) or Native SQL queries. Named parameters."
   },
   {
    "id": "w15-weekend-1",
    "group": "weekend",
    "text": "Integrate H2 database with your REST API project."
   },
   {
    "id": "w15-weekend-2",
    "group": "weekend",
    "text": "Define an `@Entity` for your resource (e.g., Task)."
   },
   {
    "id": "w15-weekend-3",
    "group": "weekend",
    "text": "Create a `JpaRepository` interface."
   },
   {
    "id": "w15-weekend-4",
    "group": "weekend",
    "text": "Implement full CRUD functionality using the repository."
   },
   {
    "id": "w15-weekend-5",
    "group": "weekend",
    "text": "Practice writing a few derived query methods and one `@Query`."
   }
  ]
 },
 {
  "n": 16,
  "title": "Advanced Spring Boot Topics",
  "tasks": [
   {
    "id": "d76",
    "day": 76,
    "text": "Global Exception Handling: `@ControllerAdvice`, `@ExceptionHandler`. Creating custom exception classes and handlers. Returning standardized error responses."
   },
   {
    "id": "d77",
    "day": 77,
    "text": "Validation: Bean Validation API (`javax.validation` / `jakarta.validation`). Using annotations like `@NotNull`, `@Size`, `@Email` on DTOs/Entities. Using `@Valid` in controller methods."
   },
   {
    "id": "d78",
    "day": 78,
    "text": "Profiles: Managing environment-specific configurations using `@Profile` annotation and `application-{profile}.properties` files (e.g., `dev`, `test`, `prod`)."
   },
   {
    "id": "d79",
    "day": 79,
    "text": "Introduction to Spring Boot Actuator: Exposing operational endpoints (`/actuator/health`, `/actuator/info`, `/actuator/metrics`, etc.). Configuration."
   },
   {
    "id": "d80",
    "day": 80,
    "text": "Introduction to Spring Boot Testing: Dependencies (`spring-boot-starter-test`). JUnit 5 basics (`@Test`). `@SpringBootTest` for loading application context. Mocking dependencies using `@MockitoBean` (replaces `@MockBean`, deprecated since Spring Boot 3.4) and Mockito basics (`when`, `verify`)."
   },
   {
    "id": "w16-weekend-1",
    "group": "weekend",
    "text": "Add global exception handling (`@ControllerAdvice`) to your project."
   },
   {
    "id": "w16-weekend-2",
    "group": "weekend",
    "text": "Add validation (`@Valid` and validation annotations) to your API endpoints."
   },
   {
    "id": "w16-weekend-3",
    "group": "weekend",
    "text": "Configure profiles (e.g., different DB settings for dev/test)."
   },
   {
    "id": "w16-weekend-4",
    "group": "weekend",
    "text": "Write basic unit tests for a Service class (plain Mockito: `@Mock` repository, `@InjectMocks` service)."
   },
   {
    "id": "w16-weekend-5",
    "group": "weekend",
    "text": "Write basic integration tests for a Controller endpoint (using `MockMvc`)."
   },
   {
    "id": "w16-weekend-6",
    "group": "weekend",
    "text": "Explore available Actuator endpoints on your running application."
   }
  ]
 },
 {
  "n": 17,
  "title": "Complexity & Basic Data Structures",
  "tasks": [
   {
    "id": "d81",
    "day": 81,
    "text": "Introduction to DSA: Why it matters for backend roles (efficiency, problem-solving). Interview context."
   },
   {
    "id": "d82",
    "day": 82,
    "text": "Big O Notation: Define Time & Space Complexity. Analyze common complexities: O(1), O(log n), O(n), O(n log n), O(n^2), O(2^n), O(n!). Best/Average/Worst case."
   },
   {
    "id": "d83",
    "day": 83,
    "text": "Practice Complexity Analysis: Analyze simple loops, nested loops, recursive functions (e.g., factorial, fibonacci)."
   },
   {
    "id": "d84",
    "day": 84,
    "text": "Data Structures: Arrays (fixed size vs dynamic - `ArrayList`). Pros/Cons, Operations (access, search, insert, delete), Complexity. Practice: Array manipulation problems (LeetCode Easy - e.g., Two Sum, Max Subarray)."
   },
   {
    "id": "d85",
    "day": 85,
    "text": "Data Structures: Linked Lists (Singly, Doubly). Concept, Implementation (Node class), Operations (insert, delete, search), Complexity. Practice: Linked List problems (LeetCode Easy - e.g., Reverse Linked List, Detect Cycle)."
   },
   {
    "id": "w17-weekend-1",
    "group": "weekend",
    "text": "Review Big O Notation concepts thoroughly."
   },
   {
    "id": "w17-weekend-2",
    "group": "weekend",
    "text": "Review Arrays and Linked Lists (pros, cons, complexities)."
   },
   {
    "id": "w17-weekend-3",
    "group": "weekend",
    "text": "Solve 5-10 LeetCode Easy problems focusing on Arrays and Linked Lists."
   },
   {
    "id": "w17-weekend-4",
    "group": "weekend",
    "text": "Practice explaining the time/space complexity of your solutions."
   }
  ]
 },
 {
  "n": 18,
  "title": "Linear Data Structures & Hashing",
  "tasks": [
   {
    "id": "d86",
    "day": 86,
    "text": "Data Structures: Stacks (LIFO). Concept, Operations (`push`, `pop`, `peek`), Implementation using Array or LinkedList. Use cases (function calls, undo, expression evaluation)."
   },
   {
    "id": "d87",
    "day": 87,
    "text": "Practice: Stack problems (LeetCode Easy/Medium - e.g., Valid Parentheses, Min Stack)."
   },
   {
    "id": "d88",
    "day": 88,
    "text": "Data Structures: Queues (FIFO). Concept, Operations (`enqueue`, `dequeue`, `peek`), Implementation using Array (circular) or LinkedList. Use cases (BFS, task scheduling)."
   },
   {
    "id": "d89",
    "day": 89,
    "text": "Practice: Queue problems (LeetCode Easy/Medium - e.g., Implement Stack using Queues, Number of Recent Calls). Deques (`ArrayDeque`)."
   },
   {
    "id": "d90",
    "day": 90,
    "text": "Hashing: Concept of Hash Functions (good properties), Collision Resolution (Separate Chaining, Open Addressing - Linear/Quadratic Probing). `HashMap`/`HashSet` internals revisited. Practice: HashMap/Set problems (LeetCode Easy/Medium - e.g., Contains Duplicate, Group Anagrams)."
   },
   {
    "id": "w18-weekend-1",
    "group": "weekend",
    "text": "Review Stacks, Queues, Deques, Hashing concepts."
   },
   {
    "id": "w18-weekend-2",
    "group": "weekend",
    "text": "Implement Stack and Queue from scratch (using Array/LinkedList)."
   },
   {
    "id": "w18-weekend-3",
    "group": "weekend",
    "text": "Solve 5-10 LeetCode Easy/Medium problems using these data structures. Focus on identifying when to use which."
   }
  ]
 },
 {
  "n": 19,
  "title": "Trees (Part 1)",
  "tasks": [
   {
    "id": "d91",
    "day": 91,
    "text": "Intro to Trees: Terminology (Root, Node, Edge, Parent, Child, Leaf, Height, Depth, Subtree). Types (Binary Tree, N-ary Tree)."
   },
   {
    "id": "d92",
    "day": 92,
    "text": "Binary Search Trees (BST): Definition, Properties (left < root < right). Operations: Search, Insert, Delete (conceptual understanding of cases). Complexity."
   },
   {
    "id": "d93",
    "day": 93,
    "text": "Practice Implementing BST Operations (Search, Insert) in Java."
   },
   {
    "id": "d94",
    "day": 94,
    "text": "Tree Traversals: Depth-First Search (DFS) - In-order, Pre-order, Post-order. Recursive and Iterative (using Stack) implementations."
   },
   {
    "id": "d95",
    "day": 95,
    "text": "Practice: BST and Traversal problems (LeetCode Easy/Medium - e.g., Validate BST, Max Depth of Binary Tree, Inorder Traversal)."
   },
   {
    "id": "w19-weekend-1",
    "group": "weekend",
    "text": "Review Tree terminology, BST properties, and DFS traversals (In/Pre/Post)."
   },
   {
    "id": "w19-weekend-2",
    "group": "weekend",
    "text": "Implement DFS traversals both recursively and iteratively."
   },
   {
    "id": "w19-weekend-3",
    "group": "weekend",
    "text": "Solve LeetCode problems involving BST operations and traversals."
   }
  ]
 },
 {
  "n": 20,
  "title": "Trees (Part 2) & Heaps",
  "tasks": [
   {
    "id": "d96",
    "day": 96,
    "text": "Tree Traversals: Breadth-First Search (BFS) / Level-order Traversal (using Queue). Implementation."
   },
   {
    "id": "d97",
    "day": 97,
    "text": "Balanced Trees: Concept only - Why needed? Examples (AVL, Red-Black Tree - understand they exist to maintain O(log n) operations). Not usually required to implement in interviews."
   },
   {
    "id": "d98",
    "day": 98,
    "text": "Heaps (Binary Heap): Concept (Min-Heap, Max-Heap), Properties (Complete Binary Tree, Heap Property). Implementation using Arrays. Operations: Insert (`siftUp`), Extract-Min/Max (`siftDown`), Heapify. Complexity."
   },
   {
    "id": "d99",
    "day": 99,
    "text": "Priority Queues: Concept. Implementation using Heaps. Java `PriorityQueue` class usage and customization (Comparator)."
   },
   {
    "id": "d100",
    "day": 100,
    "text": "Practice: Heap/Priority Queue problems (LeetCode Medium - e.g., Kth Largest Element in an Array, Top K Frequent Elements, Merge K Sorted Lists)."
   },
   {
    "id": "w20-weekend-1",
    "group": "weekend",
    "text": "Review BFS/Level-order traversal."
   },
   {
    "id": "w20-weekend-2",
    "group": "weekend",
    "text": "Review Heap concepts, operations, and implementation using arrays."
   },
   {
    "id": "w20-weekend-3",
    "group": "weekend",
    "text": "Review Priority Queues and Java's `PriorityQueue`."
   },
   {
    "id": "w20-weekend-4",
    "group": "weekend",
    "text": "Solve LeetCode Medium problems related to BFS, Heaps, Priority Queues."
   }
  ]
 },
 {
  "n": 21,
  "title": "Sorting & Searching Algorithms",
  "tasks": [
   {
    "id": "d101",
    "day": 101,
    "text": "Simple Sorting Algorithms: Bubble Sort, Selection Sort, Insertion Sort. Implementation, Time/Space Complexity (O(n^2)). Best case for Insertion Sort."
   },
   {
    "id": "d102",
    "day": 102,
    "text": "Efficient Sorting Algorithms: Merge Sort. Divide and Conquer strategy. Implementation (recursive), Time/Space Complexity (O(n log n), O(n) space). Stable sort."
   },
   {
    "id": "d103",
    "day": 103,
    "text": "Efficient Sorting Algorithms: Quick Sort. Divide and Conquer strategy. Implementation (recursive, partitioning), Time/Space Complexity (Average O(n log n), Worst O(n^2)), In-place sort (O(log n) space for recursion stack). Pivot selection impact."
   },
   {
    "id": "d104",
    "day": 104,
    "text": "Comparison of Sorting Algorithms. Heap Sort (using Heap knowledge). Java's built-in sorts: `Arrays.sort()` on primitives uses dual-pivot quicksort; `Collections.sort()` and object arrays use TimSort (stable). When to use which?"
   },
   {
    "id": "d105",
    "day": 105,
    "text": "Searching Algorithms: Linear Search (O(n)). Binary Search (O(log n) - requires sorted array). Implementation (iterative, recursive). Practice: Binary Search problems (LeetCode Easy/Medium - e.g., Search Insert Position, Find Minimum in Rotated Sorted Array)."
   },
   {
    "id": "w21-weekend-1",
    "group": "weekend",
    "text": "Review all sorting algorithms covered (implementations, complexities, stability, space)."
   },
   {
    "id": "w21-weekend-2",
    "group": "weekend",
    "text": "Implement Merge Sort & Quick Sort from scratch."
   },
   {
    "id": "w21-weekend-3",
    "group": "weekend",
    "text": "Review Binary Search implementation details (handling indices, termination condition)."
   },
   {
    "id": "w21-weekend-4",
    "group": "weekend",
    "text": "Solve LeetCode problems requiring sorting or binary search (including variations on BS)."
   }
  ]
 },
 {
  "n": 22,
  "title": "Graphs",
  "tasks": [
   {
    "id": "d106",
    "day": 106,
    "text": "Intro to Graphs: Terminology (Vertex, Edge, Directed, Undirected, Weighted, Cycle). Representation: Adjacency Matrix vs Adjacency List (Pros/Cons, Implementation)."
   },
   {
    "id": "d107",
    "day": 107,
    "text": "Graph Traversal: Breadth-First Search (BFS). Algorithm (using Queue). Use Cases (shortest path in unweighted graph, level order traversal). Implementation."
   },
   {
    "id": "d108",
    "day": 108,
    "text": "Practice: BFS problems (LeetCode Medium - e.g., Number of Islands, Rotting Oranges)."
   },
   {
    "id": "d109",
    "day": 109,
    "text": "Graph Traversal: Depth-First Search (DFS). Algorithm (using Stack - iterative, or Recursion). Use Cases (cycle detection, connected components, topological sort). Implementation."
   },
   {
    "id": "d110",
    "day": 110,
    "text": "Practice: DFS problems (LeetCode Medium - e.g., Course Schedule, Clone Graph)."
   },
   {
    "id": "w22-weekend-1",
    "group": "weekend",
    "text": "Review Graph terminology, representations (Adj List preferred for sparse graphs)."
   },
   {
    "id": "w22-weekend-2",
    "group": "weekend",
    "text": "Review BFS and DFS algorithms (implementations, complexities, use cases)."
   },
   {
    "id": "w22-weekend-3",
    "group": "weekend",
    "text": "Implement both BFS and DFS traversals (iterative & recursive for DFS)."
   },
   {
    "id": "w22-weekend-4",
    "group": "weekend",
    "text": "Solve LeetCode Medium graph problems (mix of BFS/DFS)."
   }
  ]
 },
 {
  "n": 23,
  "title": "System Design & Behavioral Prep",
  "tasks": [
   {
    "id": "d111",
    "day": 111,
    "text": "Introduction to System Design: Goals (Scalability, Availability, Reliability, Latency, Consistency). CAP Theorem (Consistency, Availability, Partition Tolerance - basic understanding). Trade-offs."
   },
   {
    "id": "d112",
    "day": 112,
    "text": "Common Components: Load Balancers (types), Databases (SQL vs NoSQL - when to use which?), Caching (Client-side, Server-side, CDN, Database; Strategies - Cache-Aside, Read-Through, Write-Through, Write-Back), Message Queues (purpose)."
   },
   {
    "id": "d113",
    "day": 113,
    "text": "System Design Case Study Walkthrough (e.g., TinyURL): Requirements gathering, API Design, Database Schema, High-level components, Basic Scaling (read replicas, sharding concept). Focus on the process."
   },
   {
    "id": "d114",
    "day": 114,
    "text": "Back-of-the-envelope estimations: Calculating Storage, Bandwidth, QPS needs. API Design Best Practices (REST principles, versioning, idempotency)."
   },
   {
    "id": "d115",
    "day": 115,
    "text": "Behavioral Questions: Importance. STAR Method (Situation, Task, Action, Result). Prepare 3-5 detailed stories covering: challenging project, teamwork/collaboration, handling conflict, failure/mistake and learning, success/achievement, dealing with ambiguity."
   },
   {
    "id": "w23-weekend-1",
    "group": "weekend",
    "text": "Practice outlining a System Design problem (e.g., Instagram Feed, Twitter Search - focus on components and data flow). Use a framework (e.g., Clarify -> Estimate -> API -> DB -> High-Level -> Deep Dive -> Scale/Bottlenecks)."
   },
   {
    "id": "w23-weekend-2",
    "group": "weekend",
    "text": "Write down and refine STAR stories. Practice telling them aloud."
   },
   {
    "id": "w23-weekend-3",
    "group": "weekend",
    "text": "Review common behavioral questions online and think about your answers."
   }
  ]
 },
 {
  "n": 24,
  "title": "Mock Interviews & Refinement",
  "tasks": [
   {
    "id": "d116",
    "day": 116,
    "text": "Mock DSA Interview (focus on 1-2 Medium problems). Get feedback on communication, problem-solving approach, coding clarity, complexity analysis. Use peer/platform (Pramp, LeetCode Mock)."
   },
   {
    "id": "d117",
    "day": 117,
    "text": "Mock Java/Spring Conceptual Interview. Prepare questions on Core Java, Java 8, SOLID, Patterns, Spring Boot internals, REST, JPA. Get feedback on clarity and depth."
   },
   {
    "id": "d118",
    "day": 118,
    "text": "Mock System Design Interview (High-level discussion of a common problem). Focus on interaction, clarifying requirements, exploring trade-offs, drawing diagrams."
   },
   {
    "id": "d119",
    "day": 119,
    "text": "Mock Behavioral Interview. Practice answering questions using STAR method based on prepared stories. Get feedback on delivery and content."
   },
   {
    "id": "d120",
    "day": 120,
    "text": "Combined Mock Interview (e.g., 1 DSA + quick concepts + behavioral). Simulate a real interview round. Final review based on feedback."
   },
   {
    "id": "w24-daily-1",
    "group": "daily",
    "text": "Solve 1-2 LeetCode Medium problems (timed)."
   },
   {
    "id": "w24-daily-2",
    "group": "daily",
    "text": "Review concepts identified as weak during mocks."
   },
   {
    "id": "w24-daily-3",
    "group": "daily",
    "text": "Refine explanation of personal projects on resume."
   },
   {
    "id": "w24-weekend-1",
    "group": "weekend",
    "text": "Analyze all mock interview feedback critically."
   },
   {
    "id": "w24-weekend-2",
    "group": "weekend",
    "text": "Perform targeted revision of weakest areas (DSA topics, Core Java, Spring, System Design)."
   },
   {
    "id": "w24-weekend-3",
    "group": "weekend",
    "text": "Final resume check - ensure it highlights skills learned and projects."
   },
   {
    "id": "w24-weekend-4",
    "group": "weekend",
    "text": "Relax and build confidence before starting active interviewing."
   }
  ]
 }
];
