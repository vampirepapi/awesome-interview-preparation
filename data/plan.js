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
  "title": "JVM Internals & Modern Java",
  "tasks": [
   {
    "id": "jvm-memory",
    "day": 31,
    "text": "JVM memory: heap (young and old generation), thread stacks, metaspace. Class loading in brief. `StackOverflowError` vs `OutOfMemoryError`, and what usually causes each."
   },
   {
    "id": "jvm-gc",
    "day": 32,
    "text": "Garbage collection: reachability and GC roots, minor vs major collections, stop-the-world pauses. G1 (the usual default) vs ZGC (low pause). How a Java program can still leak memory (static collections, unclosed resources, `ThreadLocal`)."
   },
   {
    "id": "deadlocks",
    "day": 33,
    "text": "Deadlocks: the four conditions, preventing them with lock ordering and `tryLock`. `ReentrantLock` and `ReadWriteLock` vs `synchronized`. `ThreadLocal` and its pitfalls in thread pools."
   },
   {
    "id": "completable-future",
    "day": 34,
    "text": "`CompletableFuture`: `supplyAsync`, `thenApply` vs `thenCompose`, `thenCombine`, `allOf`, `exceptionally`. Why to pass your own executor for blocking work."
   },
   {
    "id": "modern-java",
    "day": 35,
    "text": "Java after 8: `var`, text blocks, switch expressions, records (16), sealed classes (17), pattern matching for `switch` and virtual threads (21). When virtual threads help (blocking I/O) and when they do not (CPU-bound work)."
   },
   {
    "id": "jvm-weekend-1",
    "group": "weekend",
    "text": "Write a small program that leaks memory, run it with a low `-Xmx`, and find the leak in a heap dump with VisualVM."
   },
   {
    "id": "jvm-weekend-2",
    "group": "weekend",
    "text": "Write a deadlock on purpose, find it with `jstack`, then fix it."
   },
   {
    "id": "jvm-weekend-3",
    "group": "weekend",
    "text": "Call three slow methods in parallel with `CompletableFuture` and combine the results. Then do the same with virtual threads."
   }
  ]
 },
 {
  "n": 8,
  "title": "SOLID Principles",
  "tasks": [
   {
    "id": "d33",
    "day": 36,
    "text": "**S**ingle Responsibility Principle (SRP), and why SOLID matters for maintainable code. Identify violations, then refactor a simple class to follow SRP."
   },
   {
    "id": "d35",
    "day": 37,
    "text": "**O**pen/Closed Principle (OCP): the role of abstraction and polymorphism. Practice: add a new notification type without changing existing code."
   },
   {
    "id": "d37",
    "day": 38,
    "text": "**L**iskov Substitution Principle (LSP): the \"is-a\" contract taken strictly. Common violations (e.g., throwing unexpected exceptions) and why some inheritance hierarchies break it."
   },
   {
    "id": "d38",
    "day": 39,
    "text": "**I**nterface Segregation Principle (ISP). Define, benefits of smaller, client-specific interfaces over large, monolithic ones."
   },
   {
    "id": "d39",
    "day": 40,
    "text": "**D**ependency Inversion Principle (DIP). Define, depend on abstractions, not concretions. Relation to IoC/DI frameworks (like Spring)."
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
   },
   {
    "id": "w7-weekend-3",
    "group": "weekend",
    "text": "Refactor one small personal project class by class. Be ready to explain the trade-offs, including when SOLID is overkill."
   }
  ]
 },
 {
  "n": 9,
  "title": "Design Patterns (Part 1): Creational & Structural",
  "tasks": [
   {
    "id": "d42",
    "day": 41,
    "text": "What design patterns are for. Singleton: eager, lazy, static holder and enum implementations, thread safety, use cases and drawbacks."
   },
   {
    "id": "d44",
    "day": 42,
    "text": "Factory Method (defer creation to subclasses) and Abstract Factory (families of related objects). Implement both and compare them."
   },
   {
    "id": "d45",
    "day": 43,
    "text": "Builder Pattern: Define, Effective Java approach (static nested builder), use cases (complex object construction, immutability)."
   },
   {
    "id": "d47",
    "day": 44,
    "text": "Adapter: make incompatible interfaces work together. Object adapter (composition) vs class adapter (inheritance, less common in Java)."
   },
   {
    "id": "d49",
    "day": 45,
    "text": "Decorator: add responsibilities without subclassing. Java I/O (`BufferedReader(new FileReader(...))`) as the classic example."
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
   },
   {
    "id": "w10-weekend-3",
    "group": "weekend",
    "text": "Compare Decorator with inheritance for adding functionality."
   }
  ]
 },
 {
  "n": 10,
  "title": "Design Patterns (Part 2): Structural & Behavioral",
  "tasks": [
   {
    "id": "d51",
    "day": 46,
    "text": "Facade: a simple interface over a complex subsystem. Proxy: control access to an object (virtual, protection, remote). Spring uses proxies for `@Transactional`, so know this one well."
   },
   {
    "id": "d55",
    "day": 47,
    "text": "Strategy: a family of interchangeable algorithms, and how it follows OCP. Implement one (e.g., payment methods) with interfaces, then with lambdas."
   },
   {
    "id": "d57",
    "day": 48,
    "text": "Observer: one-to-many notification. Subject and observer interfaces, event listeners, and how message queues apply the same idea."
   },
   {
    "id": "d59",
    "day": 49,
    "text": "Template Method: an algorithm skeleton with steps left to subclasses. Compare it with Strategy. Spring's `JdbcTemplate` is a close relative."
   },
   {
    "id": "d60",
    "day": 50,
    "text": "Composite (tree structures treated uniformly) and Command (a request as an object). Know the purpose and structure of each."
   },
   {
    "id": "w11-weekend-2",
    "group": "weekend",
    "text": "Implement Proxy, Strategy and Composite from scratch."
   },
   {
    "id": "w12-weekend-2",
    "group": "weekend",
    "text": "Implement Observer, Template Method and Command from scratch."
   },
   {
    "id": "w12-weekend-3",
    "group": "weekend",
    "text": "Revisit all patterns covered so far - make flashcards or notes summarizing purpose and structure."
   }
  ]
 },
 {
  "n": 11,
  "title": "SQL & Databases",
  "tasks": [
   {
    "id": "sql-joins",
    "day": 51,
    "text": "Joins: `INNER`, `LEFT`, `RIGHT`, `FULL`, self joins. `WHERE` vs `ON` in an outer join, and how `NULL` behaves in comparisons."
   },
   {
    "id": "sql-aggregates",
    "day": 52,
    "text": "Aggregation: `GROUP BY`, `HAVING` vs `WHERE`. Subqueries, `EXISTS` vs `IN`, common table expressions, and window functions (`ROW_NUMBER`, `RANK`, `DENSE_RANK`)."
   },
   {
    "id": "sql-indexes",
    "day": 53,
    "text": "Indexes: how a B-tree index works, composite indexes and column order, covering indexes, what an index costs on writes. Read a query plan with `EXPLAIN`."
   },
   {
    "id": "sql-transactions",
    "day": 54,
    "text": "Transactions: ACID, isolation levels, and dirty, non-repeatable and phantom reads. Defaults: Read Committed in PostgreSQL, Repeatable Read in MySQL InnoDB. Optimistic vs pessimistic locking."
   },
   {
    "id": "sql-design",
    "day": 55,
    "text": "Schema design: primary and foreign keys, one-to-many and many-to-many, normal forms up to 3NF, and when to denormalize."
   },
   {
    "id": "sql-weekend-1",
    "group": "weekend",
    "text": "Solve the classics: second highest salary, top N per group, duplicate rows, customers with no orders."
   },
   {
    "id": "sql-weekend-2",
    "group": "weekend",
    "text": "Load a table with 100,000+ rows, run a slow query, add an index, and compare the `EXPLAIN` output before and after."
   },
   {
    "id": "sql-weekend-3",
    "group": "weekend",
    "text": "Open two database sessions and reproduce a non-repeatable read. Then prevent it with a higher isolation level."
   }
  ]
 },
 {
  "n": 12,
  "title": "Spring Framework & Spring Boot Introduction",
  "tasks": [
   {
    "id": "d61",
    "day": 56,
    "text": "Why Spring? Core Concepts: Inversion of Control (IoC) Container, Dependency Injection (DI). Benefits."
   },
   {
    "id": "d62",
    "day": 57,
    "text": "Spring Boot Introduction: Goals (convention over configuration), Auto-configuration, Starters. Set up a project (Spring Initializr, Maven/Gradle basics). Project Structure."
   },
   {
    "id": "d63",
    "day": 58,
    "text": "Spring Core Annotations: `@Component`, `@Service`, `@Repository`, `@Configuration`. Component Scanning (`@ComponentScan`)."
   },
   {
    "id": "d64",
    "day": 59,
    "text": "Dependency Injection: `@Autowired`. Constructor Injection (preferred) vs. Setter/Field Injection. Qualifiers (`@Qualifier`, `@Primary`)."
   },
   {
    "id": "d65",
    "day": 60,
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
  "n": 13,
  "title": "Spring Boot Web (REST APIs)",
  "tasks": [
   {
    "id": "d66",
    "day": 61,
    "text": "Intro to Spring MVC. Role of `DispatcherServlet`. Request lifecycle (conceptual understanding)."
   },
   {
    "id": "d67",
    "day": 62,
    "text": "Building REST Controllers: `@RestController` (combines `@Controller` and `@ResponseBody`). `@RequestMapping` (class/method level)."
   },
   {
    "id": "d68",
    "day": 63,
    "text": "Handling HTTP Methods: `@GetMapping`, `@PostMapping`, `@PutMapping`, `@DeleteMapping`."
   },
   {
    "id": "d69",
    "day": 64,
    "text": "Request Handling: Extracting data using `@PathVariable`, `@RequestParam`, `@RequestBody`. Automatic JSON conversion (Jackson)."
   },
   {
    "id": "d70",
    "day": 65,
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
  "n": 14,
  "title": "Spring Data JPA & Transactions",
  "tasks": [
   {
    "id": "d72",
    "day": 66,
    "text": "ORM and JPA. Configure the database connection (start with H2 in-memory). Entities: `@Entity`, `@Id`, `@GeneratedValue`, `@Column`."
   },
   {
    "id": "d74",
    "day": 67,
    "text": "`JpaRepository`: built-in CRUD, and derived query methods (e.g., `findByTitle(String title)`, `findByStatusAndPriority(...)`)."
   },
   {
    "id": "d75",
    "day": 68,
    "text": "Custom Queries: `@Query` annotation for writing custom JPQL (Java Persistence Query Language) or Native SQL queries. Named parameters."
   },
   {
    "id": "jpa-n-plus-one",
    "day": 69,
    "text": "Relationships: `@OneToMany`, `@ManyToOne`, lazy vs eager loading. The N+1 query problem: spot it in the SQL log and fix it with `JOIN FETCH` or `@EntityGraph`. What causes `LazyInitializationException`."
   },
   {
    "id": "spring-transactional",
    "day": 70,
    "text": "`@Transactional`: how the proxy works, why calling it from the same class skips it, rollback rules (unchecked exceptions by default), propagation (`REQUIRED` vs `REQUIRES_NEW`), `readOnly`, isolation."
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
    "id": "w15-weekend-4",
    "group": "weekend",
    "text": "Implement full CRUD functionality using the repository."
   },
   {
    "id": "w15-weekend-5",
    "group": "weekend",
    "text": "Practice writing a few derived query methods and one `@Query`."
   },
   {
    "id": "jpa-weekend-1",
    "group": "weekend",
    "text": "Add a second entity with a relationship, cause an N+1 problem on purpose, then fix it."
   },
   {
    "id": "jpa-weekend-2",
    "group": "weekend",
    "text": "Write a two-step service method that fails halfway, and prove that `@Transactional` rolls it back."
   }
  ]
 },
 {
  "n": 15,
  "title": "Production-Ready Spring Boot & Security",
  "tasks": [
   {
    "id": "d77",
    "day": 71,
    "text": "Global exception handling (`@ControllerAdvice`, `@ExceptionHandler`) with a standard error response. Bean Validation (`jakarta.validation`): `@NotNull`, `@Size`, `@Email`, and `@Valid` in controllers."
   },
   {
    "id": "d79",
    "day": 72,
    "text": "Profiles: `@Profile` and `application-{profile}.properties` for `dev`, `test` and `prod`. Actuator: `/actuator/health`, `/actuator/info`, `/actuator/metrics`, and why not to expose everything."
   },
   {
    "id": "d80",
    "day": 73,
    "text": "Introduction to Spring Boot Testing: Dependencies (`spring-boot-starter-test`). JUnit 5 basics (`@Test`). `@SpringBootTest` for loading application context. Mocking dependencies using `@MockitoBean` (replaces `@MockBean`, deprecated since Spring Boot 3.4) and Mockito basics (`when`, `verify`)."
   },
   {
    "id": "spring-security",
    "day": 74,
    "text": "Spring Security: authentication vs authorization, the filter chain, a `SecurityFilterChain` bean, `UserDetailsService`, `PasswordEncoder` (BCrypt), roles and `@PreAuthorize`."
   },
   {
    "id": "spring-jwt",
    "day": 75,
    "text": "JWT: header, payload and signature, and why the payload is not secret. Stateless login flow, access vs refresh tokens, expiry and revocation. CSRF and CORS in one sentence each. OAuth2 in outline."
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
    "id": "security-weekend-1",
    "group": "weekend",
    "text": "Protect the API with JWT login: one endpoint for any user, one for admins only. Test both."
   }
  ]
 },
 {
  "n": 16,
  "title": "Microservices, Kafka & Docker",
  "tasks": [
   {
    "id": "ms-basics",
    "day": 76,
    "text": "Microservices vs monolith: when each is the right choice. Splitting by business capability, a database per service, API gateway, service discovery, REST vs messaging."
   },
   {
    "id": "ms-resilience",
    "day": 77,
    "text": "Failure between services: timeouts, retries with backoff, circuit breaker (Resilience4j), idempotent requests. Data across services: saga and transactional outbox."
   },
   {
    "id": "ms-kafka",
    "day": 78,
    "text": "Kafka: topics, partitions, offsets, brokers, producers, consumer groups. Order is kept only within a partition. Kafka vs RabbitMQ in outline."
   },
   {
    "id": "ms-spring-kafka",
    "day": 79,
    "text": "Kafka with Spring: `KafkaTemplate`, `@KafkaListener`. At-most-once, at-least-once and exactly-once delivery, idempotent consumers, retries and dead-letter topics."
   },
   {
    "id": "ms-docker",
    "day": 80,
    "text": "Docker: image vs container, layers, a multi-stage `Dockerfile` for a Spring Boot app, Docker Compose. What Kubernetes adds (pods, deployments, services) and what a CI/CD pipeline does."
   },
   {
    "id": "ms-weekend-1",
    "group": "weekend",
    "text": "Run your Spring Boot API and its database with Docker Compose."
   },
   {
    "id": "ms-weekend-2",
    "group": "weekend",
    "text": "Publish an event to Kafka when a task is created, and consume it in a second small service."
   },
   {
    "id": "ms-weekend-3",
    "group": "weekend",
    "text": "Make the consumer safe to run twice on the same event, and explain how it works."
   }
  ]
 },
 {
  "n": 17,
  "title": "Complexity, Arrays & Hashing",
  "tasks": [
   {
    "id": "d83",
    "day": 81,
    "text": "Big O for time and space: O(1), O(log n), O(n), O(n log n), O(n^2), O(2^n). Best, average and worst case. Analyze loops, nested loops and recursion.",
    "problems": [
     "contains-duplicate"
    ]
   },
   {
    "id": "d84",
    "day": 82,
    "text": "Arrays: fixed size vs `ArrayList`, the cost of each operation. Prefix and suffix passes, and Kadane's algorithm for the maximum subarray.",
    "problems": [
     "best-time-stock",
     "product-array",
     "maximum-subarray"
    ]
   },
   {
    "id": "d90",
    "day": 83,
    "text": "Hashing: hash functions, collisions (chaining, open addressing), `HashMap` and `HashSet` internals. Trading memory for speed.",
    "problems": [
     "two-sum",
     "valid-anagram",
     "group-anagrams",
     "longest-consecutive"
    ]
   },
   {
    "id": "two-pointers",
    "day": 84,
    "text": "Two pointers: from both ends on sorted input, or slow and fast in one direction. Why it turns O(n^2) into O(n).",
    "problems": [
     "valid-palindrome",
     "two-sum-ii",
     "3sum",
     "container-water"
    ]
   },
   {
    "id": "sliding-window",
    "day": 85,
    "text": "Sliding window: fixed vs variable size. Grow the right edge, shrink the left edge while the window is invalid, and track counts in a map.",
    "problems": [
     "longest-substring",
     "longest-repeating",
     "permutation-string",
     "min-window"
    ]
   },
   {
    "id": "w17-weekend-1",
    "group": "weekend",
    "text": "Review Big O Notation concepts thoroughly."
   },
   {
    "id": "w17-weekend-4",
    "group": "weekend",
    "text": "Explain the time and space complexity of every solution you wrote this week, aloud."
   },
   {
    "id": "matrix-weekend",
    "group": "weekend",
    "text": "Matrix and string practice: in-place rotation, traversal by layers, marking rows and columns.",
    "problems": [
     "rotate-image",
     "spiral-matrix",
     "set-zeroes",
     "encode-decode"
    ]
   }
  ]
 },
 {
  "n": 18,
  "title": "Linked Lists, Stacks & Queues",
  "tasks": [
   {
    "id": "d85",
    "day": 86,
    "text": "Linked lists: singly and doubly linked, `Node` class, insert, delete, search. Iterative reversal, dummy head nodes.",
    "problems": [
     "reverse-ll",
     "merge-sorted-ll",
     "ll-cycle"
    ]
   },
   {
    "id": "ll-advanced",
    "day": 87,
    "text": "Harder linked lists: fast and slow pointers, finding the middle, combining techniques. An LRU cache from a hash map and a doubly linked list.",
    "problems": [
     "remove-nth",
     "reorder-list",
     "lru-cache"
    ]
   },
   {
    "id": "d86",
    "day": 88,
    "text": "Data Structures: Stacks (LIFO). Concept, Operations (`push`, `pop`, `peek`), Implementation using Array or LinkedList. Use cases (function calls, undo, expression evaluation).",
    "problems": [
     "valid-parentheses",
     "min-stack"
    ]
   },
   {
    "id": "d87",
    "day": 89,
    "text": "Monotonic stack: finding the next greater or smaller element in O(n). Evaluating expressions with a stack.",
    "problems": [
     "eval-rpn",
     "daily-temp",
     "largest-rectangle"
    ]
   },
   {
    "id": "d89",
    "day": 90,
    "text": "Queues (FIFO): `enqueue`, `dequeue`, `peek`, circular arrays, `ArrayDeque`. Use cases (BFS, task scheduling). A deque for the sliding window maximum.",
    "problems": [
     "sliding-max"
    ]
   },
   {
    "id": "w18-weekend-1",
    "group": "weekend",
    "text": "Review linked lists, stacks, queues and deques, and when to use each."
   },
   {
    "id": "w18-weekend-2",
    "group": "weekend",
    "text": "Implement Stack and Queue from scratch (using Array/LinkedList)."
   }
  ]
 },
 {
  "n": 19,
  "title": "Sorting & Binary Search",
  "tasks": [
   {
    "id": "d102",
    "day": 91,
    "text": "Bubble, selection and insertion sort: O(n^2), and insertion sort's best case. Merge sort: divide and conquer, O(n log n) time, O(n) space, stable."
   },
   {
    "id": "d103",
    "day": 92,
    "text": "Efficient Sorting Algorithms: Quick Sort. Divide and Conquer strategy. Implementation (recursive, partitioning), Time/Space Complexity (Average O(n log n), Worst O(n^2)), In-place sort (O(log n) space for recursion stack). Pivot selection impact. Quickselect finds the kth largest in O(n) on average.",
    "problems": [
     "kth-largest-array"
    ]
   },
   {
    "id": "d104",
    "day": 93,
    "text": "Comparing sorting algorithms: time, space and stability. Java's built-in sorts: `Arrays.sort()` on primitives uses dual-pivot quicksort; `Collections.sort()` and object arrays use TimSort (stable). When to use which?"
   },
   {
    "id": "d105",
    "day": 94,
    "text": "Binary search: O(log n) on sorted input, iterative and recursive. Getting the boundaries and the stop condition right.",
    "problems": [
     "binary-search",
     "search-2d"
    ]
   },
   {
    "id": "binary-search-answer",
    "day": 95,
    "text": "Binary search variations: rotated arrays, and searching the answer range (\"what is the smallest speed that works?\").",
    "problems": [
     "find-min-rotated",
     "search-rotated",
     "koko-bananas"
    ]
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
   }
  ]
 },
 {
  "n": 20,
  "title": "Trees, Heaps & Tries",
  "tasks": [
   {
    "id": "d94",
    "day": 96,
    "text": "Trees: terminology, height, depth. Depth-first traversals: in-order, pre-order, post-order, recursive and with a stack.",
    "problems": [
     "invert-tree",
     "max-depth",
     "same-tree",
     "subtree"
    ]
   },
   {
    "id": "d95",
    "day": 97,
    "text": "Binary search trees: left < root < right. Search, insert, delete, and why in-order traversal is sorted. Balanced trees (AVL, red-black): why they exist.",
    "problems": [
     "validate-bst",
     "kth-smallest",
     "lca-bst"
    ]
   },
   {
    "id": "d96",
    "day": 98,
    "text": "Breadth-first (level-order) traversal with a queue, one level at a time.",
    "problems": [
     "level-order",
     "right-side"
    ]
   },
   {
    "id": "d100",
    "day": 99,
    "text": "Heaps: min and max heap, array layout, sift up and sift down, heapify, heap sort. Java's `PriorityQueue` with a `Comparator`. The top-K and two-heaps patterns.",
    "problems": [
     "top-k-frequent",
     "merge-k",
     "median-stream"
    ]
   },
   {
    "id": "tries",
    "day": 100,
    "text": "Tries: prefix trees, insert, search and prefix search. When a trie beats a hash set (autocomplete, wildcard search).",
    "problems": [
     "implement-trie",
     "add-search"
    ]
   },
   {
    "id": "w19-weekend-2",
    "group": "weekend",
    "text": "Implement DFS traversals both recursively and iteratively."
   },
   {
    "id": "w20-weekend-2",
    "group": "weekend",
    "text": "Review heap operations and Java's `PriorityQueue`."
   },
   {
    "id": "trees-weekend",
    "group": "weekend",
    "text": "Harder tree problems: rebuild a tree from traversals, path sums, serialization.",
    "problems": [
     "build-tree",
     "max-path-sum",
     "serialize-tree"
    ]
   }
  ]
 },
 {
  "n": 21,
  "title": "Graphs & Backtracking",
  "tasks": [
   {
    "id": "d106",
    "day": 101,
    "text": "Intro to Graphs: Terminology (Vertex, Edge, Directed, Undirected, Weighted, Cycle). Representation: Adjacency Matrix vs Adjacency List (Pros/Cons, Implementation).",
    "problems": [
     "clone-graph"
    ]
   },
   {
    "id": "d108",
    "day": 102,
    "text": "Breadth-first search on graphs: shortest path in an unweighted graph, grids as graphs, starting from many sources at once.",
    "problems": [
     "num-islands",
     "rotting-oranges",
     "pacific-atlantic"
    ]
   },
   {
    "id": "d110",
    "day": 103,
    "text": "Depth-first search on graphs: connected components, cycle detection, topological sort.",
    "problems": [
     "course-schedule",
     "connected-components",
     "valid-tree"
    ]
   },
   {
    "id": "backtracking-1",
    "day": 104,
    "text": "Backtracking: choose, explore, undo. The decision tree behind subsets, combinations and permutations, and its complexity.",
    "problems": [
     "subsets",
     "combination-sum",
     "permutations"
    ]
   },
   {
    "id": "backtracking-2",
    "day": 105,
    "text": "Backtracking with constraints: prune early, mark and unmark visited cells, skip duplicates.",
    "problems": [
     "word-search",
     "palindrome-partitioning",
     "n-queens"
    ]
   },
   {
    "id": "w22-weekend-3",
    "group": "weekend",
    "text": "Implement both BFS and DFS traversals (iterative & recursive for DFS)."
   },
   {
    "id": "graphs-weekend",
    "group": "weekend",
    "text": "Know the next tools: union-find, and Dijkstra with a priority queue.",
    "problems": [
     "redundant-conn",
     "network-delay-time"
    ]
   },
   {
    "id": "graphs-weekend-2",
    "group": "weekend",
    "text": "Hard mix: a trie with backtracking, and topological sort on letters.",
    "problems": [
     "word-search-ii",
     "alien-dict"
    ]
   }
  ]
 },
 {
  "n": 22,
  "title": "Dynamic Programming, Greedy & Intervals",
  "tasks": [
   {
    "id": "dp-1",
    "day": 106,
    "text": "Dynamic programming: overlapping subproblems and optimal substructure. From recursion to memoization to a table to two variables.",
    "problems": [
     "climbing-stairs",
     "house-robber",
     "house-robber-ii",
     "decode-ways"
    ]
   },
   {
    "id": "dp-2",
    "day": 107,
    "text": "Choose-or-skip problems: unbounded and 0/1 knapsack, longest increasing subsequence. Define the state in one sentence before writing code.",
    "problems": [
     "coin-change",
     "word-break",
     "lis",
     "partition-equal"
    ]
   },
   {
    "id": "dp-3",
    "day": 108,
    "text": "Two-dimensional DP: grids, two strings, and palindromes that expand from the center.",
    "problems": [
     "unique-paths",
     "lcs",
     "palindromic-substrings",
     "longest-palindromic-substring"
    ]
   },
   {
    "id": "greedy",
    "day": 109,
    "text": "Greedy algorithms: when the best local choice is safe, and how to find a counterexample when it is not.",
    "problems": [
     "jump-game",
     "gas-station"
    ]
   },
   {
    "id": "intervals",
    "day": 110,
    "text": "Intervals: sort by start or end, merge overlaps, count how many overlap at once with a heap.",
    "problems": [
     "insert-interval",
     "merge-intervals",
     "non-overlap",
     "meeting-rooms",
     "meeting-rooms-ii"
    ]
   },
   {
    "id": "dp-weekend",
    "group": "weekend",
    "text": "Re-solve this week's DP problems from a blank page, then try one new one.",
    "problems": [
     "max-product-subarray"
    ]
   },
   {
    "id": "bits-weekend",
    "group": "weekend",
    "text": "Bit manipulation in one sitting: AND, OR, XOR, shifts, and the `n & (n - 1)` trick.",
    "problems": [
     "number-1-bits",
     "counting-bits",
     "reverse-bits",
     "missing-number",
     "sum-two-int"
    ]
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
