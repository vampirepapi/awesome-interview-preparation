## 6-Month Intensive Daily Planner (DSA Towards the End) - TODO List Format

**Goal:** Prepare for Java Backend Roles (3 YOE)
**Dedication:** ~2 Hours Daily
**Timeline:** 6 Months (Focus on switching within the year)
**Structure:** Core Java & JVM -> SOLID -> Design Patterns -> SQL -> Spring Boot -> Microservices -> DSA -> Interview Prep

<!--
Every task ends with a hidden comment: its permanent id, then the ids of any problems to practise (from data/problems.js).
Saved progress uses the id, so you can reword, move or renumber a task freely, but never change or reuse its id.
Give new tasks a new id, keep the day numbers in order, then run: node scripts/build.mjs
-->

---

### Phase 1: Core Java, JVM & SOLID (Months 1-2)

#### Month 1: Core Java Fundamentals & Java 8 Essentials

##### Week 1: Java Basics & OOP Intro

*   [ ] **Day 1:** Environment Setup (JDK, IDE), Basic Syntax, Data Types, Variables, Operators. <!-- d1 -->
*   [ ] **Day 2:** Control Flow (if/else, switch, loops). Practice: Simple calculation programs. <!-- d2 -->
*   [ ] **Day 3:** Intro to OOP: Classes, Objects, Constructors, `this` keyword. <!-- d3 -->
*   [ ] **Day 4:** OOP Pillars: Encapsulation (Getters/Setters, Access Modifiers). <!-- d4 -->
*   [ ] **Day 5:** OOP Pillars: Inheritance (IS-A), `super` keyword, Method Overriding. <!-- d5 -->
*   **Weekend:**
    *   [ ] Review Week 1 concepts. <!-- w1-weekend-1 -->
    *   [ ] Solve 5-10 basic Java problems (e.g., HackerRank Java). <!-- w1-weekend-2 -->
    *   [ ] Explain OOP concepts aloud. <!-- w1-weekend-3 -->

##### Week 2: OOP Deep Dive & Core APIs

*   [ ] **Day 6:** OOP Pillars: Polymorphism (Overloading vs. Overriding), `final` keyword. <!-- d6 -->
*   [ ] **Day 7:** OOP Pillars: Abstraction (Abstract Classes, Interfaces). <!-- d7 -->
*   [ ] **Day 8:** Packages, Static keyword (variables, methods, blocks, classes). <!-- d8 -->
*   [ ] **Day 9:** Exception Handling (try-catch-finally, throw, throws, checked vs. unchecked), Custom Exceptions. <!-- d9 -->
*   [ ] **Day 10:** String class (`String`, `StringBuilder`, `StringBuffer`), Immutability. <!-- d10 -->
*   **Weekend:**
    *   [ ] Review Week 2 concepts. <!-- w2-weekend-1 -->
    *   [ ] Practice exception handling scenarios. <!-- w2-weekend-2 -->
    *   [ ] Solve String manipulation problems. <!-- w2-weekend-3 -->
    *   [ ] Refactor a simple program using OOP principles learned. <!-- w2-weekend-4 -->

##### Week 3: Collections Framework

*   [ ] **Day 11:** Collections Hierarchy, `Iterable`, `Collection`. `List` (`ArrayList`, `LinkedList`), Operations, Use Cases. <!-- d11 -->
*   [ ] **Day 12:** `Set` (`HashSet`, `LinkedHashSet`, `TreeSet`), Internal working (Hashing basics). <!-- d12 -->
*   [ ] **Day 13:** `Map` (`HashMap`, `LinkedHashMap`, `TreeMap`), Internal working. <!-- d13 -->
*   [ ] **Day 14:** `equals()` and `hashCode()` contract. Importance for Collections. <!-- d14 -->
*   [ ] **Day 15:** Iterators, `Comparable` vs `Comparator`. Sorting Collections (`Collections.sort`). <!-- d15 -->
*   **Weekend:**
    *   [ ] Review Collections Framework concepts. <!-- w3-weekend-1 -->
    *   [ ] Implement programs using List, Set, Map. <!-- w3-weekend-2 -->
    *   [ ] Solve problems involving searching/sorting elements in collections. <!-- w3-weekend-3 -->
    *   [ ] Understand and explain `equals()`/`hashCode()` contract. <!-- w3-weekend-4 -->

##### Week 4: Java 8 Features (Part 1)

*   [ ] **Day 16:** Functional Interfaces (`@FunctionalInterface`), Lambda Expressions (Syntax, Usage). <!-- d16 -->
*   [ ] **Day 17:** Method References (Different types: static, instance, constructor). <!-- d17 -->
*   [ ] **Day 18:** `Stream` API Intro: Creating Streams (from Collections, Arrays, etc.), Intermediate vs. Terminal operations. <!-- d18 -->
*   [ ] **Day 19:** `Stream` API: `filter()`, `map()`, `forEach()`. Practice transforming and filtering collections. <!-- d19 -->
*   [ ] **Day 20:** `Stream` API: `collect()` (toList, toSet, toMap), `sorted()`, `distinct()`. Practice aggregation. <!-- d20 -->
*   **Weekend:**
    *   [ ] Review Java 8 Lambda, Method References, basic Stream operations. <!-- w4-weekend-1 -->
    *   [ ] Refactor previous collection-based code using Lambdas and Streams. <!-- w4-weekend-2 -->
    *   [ ] Solve stream-based coding challenges (focus on logic). <!-- w4-weekend-3 -->

#### Month 2: Advanced Java, JVM & SOLID Principles

##### Week 5: Java 8 Features (Part 2) & Concurrency Intro

*   [ ] **Day 21:** `Stream` API: `reduce()`, `flatMap()`, `limit()`, `skip()`, `groupingBy`, `partitioningBy`. <!-- d21 -->
*   [ ] **Day 22:** Primitive Streams (`IntStream`, `LongStream`, `DoubleStream`) and their specific operations. <!-- d22 -->
*   [ ] **Day 23:** `Optional` Class: Creating Optionals, `isPresent()`, `get()`, `orElse()`, `orElseGet()`, `map()`, `flatMap()`. Handling nulls effectively. <!-- d23 -->
*   [ ] **Day 24:** `Default` and `Static` methods in Interfaces. New Date/Time API (`LocalDate`, `LocalTime`, `LocalDateTime`, `Duration`, `Period`). <!-- d24 -->
*   [ ] **Day 25:** Intro to Multithreading: `Thread` class vs. `Runnable` interface. Thread lifecycle. Basic Synchronization (`synchronized` methods/blocks), race conditions. <!-- d25 -->
*   **Weekend:**
    *   [ ] Review advanced Streams, Optional, Date/Time API, Concurrency basics. <!-- w5-weekend-1 -->
    *   [ ] Solve more complex stream problems (grouping, flatMapping). <!-- w5-weekend-2 -->
    *   [ ] Write simple multi-threaded programs demonstrating race conditions and synchronized solutions. <!-- w5-weekend-3 -->

##### Week 6: Advanced Java & Concurrency

*   [ ] **Day 26:** More Concurrency: `volatile` keyword (visibility). Atomic variables (`AtomicInteger`, `AtomicBoolean`, etc.). <!-- d26 -->
*   [ ] **Day 27:** Executor Framework (`ExecutorService`, `Executors` factory methods, `ThreadPoolExecutor`, `Callable`, `Future`). Submitting tasks. <!-- d27 -->
*   [ ] **Day 28:** Concurrent Collections (`ConcurrentHashMap`, `CopyOnWriteArrayList`, `BlockingQueue`). Use cases. <!-- d28 -->
*   [ ] **Day 29:** Generics: Type parameters, Type Erasure concept, Wildcards (`? extends T`, `? super T`). Generic methods and classes. <!-- d29 -->
*   [ ] **Day 30:** Basic I/O: `File`, `InputStream`/`OutputStream`, `Reader`/`Writer`, `BufferedReader`/`Writer`. Try-with-resources statement. NIO basics (Channels, Buffers - conceptual understanding). <!-- d30 -->
*   **Weekend:**
    *   [ ] Review advanced Concurrency topics (Executors, Concurrent Collections, volatile, Atomic types). <!-- w6-weekend-1 -->
    *   [ ] Review Generics and Wildcards. <!-- w6-weekend-2 -->
    *   [ ] Review Basic I/O and Try-with-resources. <!-- w6-weekend-3 -->
    *   [ ] Practice using ExecutorService for simple tasks. <!-- w6-weekend-4 -->

##### Week 7: JVM Internals & Modern Java

*   [ ] **Day 31:** JVM memory: heap (young and old generation), thread stacks, metaspace. Class loading in brief. `StackOverflowError` vs `OutOfMemoryError`, and what usually causes each. <!-- jvm-memory -->
*   [ ] **Day 32:** Garbage collection: reachability and GC roots, minor vs major collections, stop-the-world pauses. G1 (the usual default) vs ZGC (low pause). How a Java program can still leak memory (static collections, unclosed resources, `ThreadLocal`). <!-- jvm-gc -->
*   [ ] **Day 33:** Deadlocks: the four conditions, preventing them with lock ordering and `tryLock`. `ReentrantLock` and `ReadWriteLock` vs `synchronized`. `ThreadLocal` and its pitfalls in thread pools. <!-- deadlocks -->
*   [ ] **Day 34:** `CompletableFuture`: `supplyAsync`, `thenApply` vs `thenCompose`, `thenCombine`, `allOf`, `exceptionally`. Why to pass your own executor for blocking work. <!-- completable-future -->
*   [ ] **Day 35:** Java after 8: `var`, text blocks, switch expressions, records (16), sealed classes (17), pattern matching for `switch` and virtual threads (21). When virtual threads help (blocking I/O) and when they do not (CPU-bound work). <!-- modern-java -->
*   **Weekend:**
    *   [ ] Write a small program that leaks memory, run it with a low `-Xmx`, and find the leak in a heap dump with VisualVM. <!-- jvm-weekend-1 -->
    *   [ ] Write a deadlock on purpose, find it with `jstack`, then fix it. <!-- jvm-weekend-2 -->
    *   [ ] Call three slow methods in parallel with `CompletableFuture` and combine the results. Then do the same with virtual threads. <!-- jvm-weekend-3 -->

##### Week 8: SOLID Principles

*   [ ] **Day 36:** **S**ingle Responsibility Principle (SRP), and why SOLID matters for maintainable code. Identify violations, then refactor a simple class to follow SRP. <!-- d33 -->
*   [ ] **Day 37:** **O**pen/Closed Principle (OCP): the role of abstraction and polymorphism. Practice: add a new notification type without changing existing code. <!-- d35 -->
*   [ ] **Day 38:** **L**iskov Substitution Principle (LSP): the "is-a" contract taken strictly. Common violations (e.g., throwing unexpected exceptions) and why some inheritance hierarchies break it. <!-- d37 -->
*   [ ] **Day 39:** **I**nterface Segregation Principle (ISP). Define, benefits of smaller, client-specific interfaces over large, monolithic ones. <!-- d38 -->
*   [ ] **Day 40:** **D**ependency Inversion Principle (DIP). Define, depend on abstractions, not concretions. Relation to IoC/DI frameworks (like Spring). <!-- d39 -->
*   **Weekend:**
    *   [ ] Review all 5 SOLID principles together. <!-- w8-weekend-2 -->
    *   [ ] Analyze code snippets online or from personal projects for SOLID violations and suggest improvements. Explain the "why" behind each principle. <!-- w8-weekend-3 -->
    *   [ ] Refactor one small personal project class by class. Be ready to explain the trade-offs, including when SOLID is overkill. <!-- w7-weekend-3 -->

---

### Phase 2: Patterns, Databases, Spring Boot & Microservices (Months 3-4)

#### Month 3: Design Patterns, SQL & Spring Core

##### Week 9: Design Patterns (Part 1): Creational & Structural

*   [ ] **Day 41:** What design patterns are for. Singleton: eager, lazy, static holder and enum implementations, thread safety, use cases and drawbacks. <!-- d42 -->
*   [ ] **Day 42:** Factory Method (defer creation to subclasses) and Abstract Factory (families of related objects). Implement both and compare them. <!-- d44 -->
*   [ ] **Day 43:** Builder Pattern: Define, Effective Java approach (static nested builder), use cases (complex object construction, immutability). <!-- d45 -->
*   [ ] **Day 44:** Adapter: make incompatible interfaces work together. Object adapter (composition) vs class adapter (inheritance, less common in Java). <!-- d47 -->
*   [ ] **Day 45:** Decorator: add responsibilities without subclassing. Java I/O (`BufferedReader(new FileReader(...))`) as the classic example. <!-- d49 -->
*   **Weekend:**
    *   [ ] Implement simple examples for each pattern. <!-- w9-weekend-2 -->
    *   [ ] Identify scenarios from experience or libraries where each pattern might be used. <!-- w9-weekend-3 -->
    *   [ ] Compare Decorator with inheritance for adding functionality. <!-- w10-weekend-3 -->

##### Week 10: Design Patterns (Part 2): Structural & Behavioral

*   [ ] **Day 46:** Facade: a simple interface over a complex subsystem. Proxy: control access to an object (virtual, protection, remote). Spring uses proxies for `@Transactional`, so know this one well. <!-- d51 -->
*   [ ] **Day 47:** Strategy: a family of interchangeable algorithms, and how it follows OCP. Implement one (e.g., payment methods) with interfaces, then with lambdas. <!-- d55 -->
*   [ ] **Day 48:** Observer: one-to-many notification. Subject and observer interfaces, event listeners, and how message queues apply the same idea. <!-- d57 -->
*   [ ] **Day 49:** Template Method: an algorithm skeleton with steps left to subclasses. Compare it with Strategy. Spring's `JdbcTemplate` is a close relative. <!-- d59 -->
*   [ ] **Day 50:** Composite (tree structures treated uniformly) and Command (a request as an object). Know the purpose and structure of each. <!-- d60 -->
*   **Weekend:**
    *   [ ] Implement Proxy, Strategy and Composite from scratch. <!-- w11-weekend-2 -->
    *   [ ] Implement Observer, Template Method and Command from scratch. <!-- w12-weekend-2 -->
    *   [ ] Revisit all patterns covered so far - make flashcards or notes summarizing purpose and structure. <!-- w12-weekend-3 -->

##### Week 11: SQL & Databases

*   [ ] **Day 51:** Joins: `INNER`, `LEFT`, `RIGHT`, `FULL`, self joins. `WHERE` vs `ON` in an outer join, and how `NULL` behaves in comparisons. <!-- sql-joins -->
*   [ ] **Day 52:** Aggregation: `GROUP BY`, `HAVING` vs `WHERE`. Subqueries, `EXISTS` vs `IN`, common table expressions, and window functions (`ROW_NUMBER`, `RANK`, `DENSE_RANK`). <!-- sql-aggregates -->
*   [ ] **Day 53:** Indexes: how a B-tree index works, composite indexes and column order, covering indexes, what an index costs on writes. Read a query plan with `EXPLAIN`. <!-- sql-indexes -->
*   [ ] **Day 54:** Transactions: ACID, isolation levels, and dirty, non-repeatable and phantom reads. Defaults: Read Committed in PostgreSQL, Repeatable Read in MySQL InnoDB. Optimistic vs pessimistic locking. <!-- sql-transactions -->
*   [ ] **Day 55:** Schema design: primary and foreign keys, one-to-many and many-to-many, normal forms up to 3NF, and when to denormalize. <!-- sql-design -->
*   **Weekend:**
    *   [ ] Solve the classics: second highest salary, top N per group, duplicate rows, customers with no orders. <!-- sql-weekend-1 -->
    *   [ ] Load a table with 100,000+ rows, run a slow query, add an index, and compare the `EXPLAIN` output before and after. <!-- sql-weekend-2 -->
    *   [ ] Open two database sessions and reproduce a non-repeatable read. Then prevent it with a higher isolation level. <!-- sql-weekend-3 -->

##### Week 12: Spring Framework & Spring Boot Introduction

*   [ ] **Day 56:** Why Spring? Core Concepts: Inversion of Control (IoC) Container, Dependency Injection (DI). Benefits. <!-- d61 -->
*   [ ] **Day 57:** Spring Boot Introduction: Goals (convention over configuration), Auto-configuration, Starters. Set up a project (Spring Initializr, Maven/Gradle basics). Project Structure. <!-- d62 -->
*   [ ] **Day 58:** Spring Core Annotations: `@Component`, `@Service`, `@Repository`, `@Configuration`. Component Scanning (`@ComponentScan`). <!-- d63 -->
*   [ ] **Day 59:** Dependency Injection: `@Autowired`. Constructor Injection (preferred) vs. Setter/Field Injection. Qualifiers (`@Qualifier`, `@Primary`). <!-- d64 -->
*   [ ] **Day 60:** Spring Bean Lifecycle (conceptual understanding: instantiation, population, initialization, destruction). Bean Scopes (`singleton`, `prototype`, `request`, `session`). <!-- d65 -->
*   **Weekend:**
    *   [ ] Review Spring Core concepts (IoC, DI). <!-- w13-weekend-1 -->
    *   [ ] Review Spring annotations (`@Component` hierarchy, `@Autowired`, `@Qualifier`, `@Primary`). <!-- w13-weekend-2 -->
    *   [ ] Set up a simple Spring Boot "Hello World" project. <!-- w13-weekend-3 -->
    *   [ ] Practice DI with different annotations and injection types (constructor, setter). <!-- w13-weekend-4 -->

#### Month 4: Spring Boot & Microservices

##### Week 13: Spring Boot Web (REST APIs)

*   [ ] **Day 61:** Intro to Spring MVC. Role of `DispatcherServlet`. Request lifecycle (conceptual understanding). <!-- d66 -->
*   [ ] **Day 62:** Building REST Controllers: `@RestController` (combines `@Controller` and `@ResponseBody`). `@RequestMapping` (class/method level). <!-- d67 -->
*   [ ] **Day 63:** Handling HTTP Methods: `@GetMapping`, `@PostMapping`, `@PutMapping`, `@DeleteMapping`. <!-- d68 -->
*   [ ] **Day 64:** Request Handling: Extracting data using `@PathVariable`, `@RequestParam`, `@RequestBody`. Automatic JSON conversion (Jackson). <!-- d69 -->
*   [ ] **Day 65:** Response Handling: Returning data (POJOs automatically converted to JSON). Setting Response Status (`@ResponseStatus`, `ResponseEntity`). Basic Error Handling (`@ResponseStatus` on exceptions). <!-- d70 -->
*   **Weekend:**
    *   [ ] Build a simple REST API (e.g., managing a list of Tasks/Notes in memory). <!-- w14-weekend-1 -->
    *   [ ] Implement GET (all, by ID), POST, PUT, DELETE endpoints. <!-- w14-weekend-2 -->
    *   [ ] Practice using `@PathVariable`, `@RequestParam`, `@RequestBody`. <!-- w14-weekend-3 -->
    *   [ ] Test endpoints using Postman or curl. <!-- w14-weekend-4 -->

##### Week 14: Spring Data JPA & Transactions

*   [ ] **Day 66:** ORM and JPA. Configure the database connection (start with H2 in-memory). Entities: `@Entity`, `@Id`, `@GeneratedValue`, `@Column`. <!-- d72 -->
*   [ ] **Day 67:** `JpaRepository`: built-in CRUD, and derived query methods (e.g., `findByTitle(String title)`, `findByStatusAndPriority(...)`). <!-- d74 -->
*   [ ] **Day 68:** Custom Queries: `@Query` annotation for writing custom JPQL (Java Persistence Query Language) or Native SQL queries. Named parameters. <!-- d75 -->
*   [ ] **Day 69:** Relationships: `@OneToMany`, `@ManyToOne`, lazy vs eager loading. The N+1 query problem: spot it in the SQL log and fix it with `JOIN FETCH` or `@EntityGraph`. What causes `LazyInitializationException`. <!-- jpa-n-plus-one -->
*   [ ] **Day 70:** `@Transactional`: how the proxy works, why calling it from the same class skips it, rollback rules (unchecked exceptions by default), propagation (`REQUIRED` vs `REQUIRES_NEW`), `readOnly`, isolation. <!-- spring-transactional -->
*   **Weekend:**
    *   [ ] Integrate H2 database with your REST API project. <!-- w15-weekend-1 -->
    *   [ ] Define an `@Entity` for your resource (e.g., Task). <!-- w15-weekend-2 -->
    *   [ ] Implement full CRUD functionality using the repository. <!-- w15-weekend-4 -->
    *   [ ] Practice writing a few derived query methods and one `@Query`. <!-- w15-weekend-5 -->
    *   [ ] Add a second entity with a relationship, cause an N+1 problem on purpose, then fix it. <!-- jpa-weekend-1 -->
    *   [ ] Write a two-step service method that fails halfway, and prove that `@Transactional` rolls it back. <!-- jpa-weekend-2 -->

##### Week 15: Production-Ready Spring Boot & Security

*   [ ] **Day 71:** Global exception handling (`@ControllerAdvice`, `@ExceptionHandler`) with a standard error response. Bean Validation (`jakarta.validation`): `@NotNull`, `@Size`, `@Email`, and `@Valid` in controllers. <!-- d77 -->
*   [ ] **Day 72:** Profiles: `@Profile` and `application-{profile}.properties` for `dev`, `test` and `prod`. Actuator: `/actuator/health`, `/actuator/info`, `/actuator/metrics`, and why not to expose everything. <!-- d79 -->
*   [ ] **Day 73:** Introduction to Spring Boot Testing: Dependencies (`spring-boot-starter-test`). JUnit 5 basics (`@Test`). `@SpringBootTest` for loading application context. Mocking dependencies using `@MockitoBean` (replaces `@MockBean`, deprecated since Spring Boot 3.4) and Mockito basics (`when`, `verify`). <!-- d80 -->
*   [ ] **Day 74:** Spring Security: authentication vs authorization, the filter chain, a `SecurityFilterChain` bean, `UserDetailsService`, `PasswordEncoder` (BCrypt), roles and `@PreAuthorize`. <!-- spring-security -->
*   [ ] **Day 75:** JWT: header, payload and signature, and why the payload is not secret. Stateless login flow, access vs refresh tokens, expiry and revocation. CSRF and CORS in one sentence each. OAuth2 in outline. <!-- spring-jwt -->
*   **Weekend:**
    *   [ ] Add global exception handling (`@ControllerAdvice`) to your project. <!-- w16-weekend-1 -->
    *   [ ] Add validation (`@Valid` and validation annotations) to your API endpoints. <!-- w16-weekend-2 -->
    *   [ ] Write basic unit tests for a Service class (plain Mockito: `@Mock` repository, `@InjectMocks` service). <!-- w16-weekend-4 -->
    *   [ ] Write basic integration tests for a Controller endpoint (using `MockMvc`). <!-- w16-weekend-5 -->
    *   [ ] Protect the API with JWT login: one endpoint for any user, one for admins only. Test both. <!-- security-weekend-1 -->

##### Week 16: Microservices, Kafka & Docker

*   [ ] **Day 76:** Microservices vs monolith: when each is the right choice. Splitting by business capability, a database per service, API gateway, service discovery, REST vs messaging. <!-- ms-basics -->
*   [ ] **Day 77:** Failure between services: timeouts, retries with backoff, circuit breaker (Resilience4j), idempotent requests. Data across services: saga and transactional outbox. <!-- ms-resilience -->
*   [ ] **Day 78:** Kafka: topics, partitions, offsets, brokers, producers, consumer groups. Order is kept only within a partition. Kafka vs RabbitMQ in outline. <!-- ms-kafka -->
*   [ ] **Day 79:** Kafka with Spring: `KafkaTemplate`, `@KafkaListener`. At-most-once, at-least-once and exactly-once delivery, idempotent consumers, retries and dead-letter topics. <!-- ms-spring-kafka -->
*   [ ] **Day 80:** Docker: image vs container, layers, a multi-stage `Dockerfile` for a Spring Boot app, Docker Compose. What Kubernetes adds (pods, deployments, services) and what a CI/CD pipeline does. <!-- ms-docker -->
*   **Weekend:**
    *   [ ] Run your Spring Boot API and its database with Docker Compose. <!-- ms-weekend-1 -->
    *   [ ] Publish an event to Kafka when a task is created, and consume it in a second small service. <!-- ms-weekend-2 -->
    *   [ ] Make the consumer safe to run twice on the same event, and explain how it works. <!-- ms-weekend-3 -->

---

### Phase 3: DSA Intensive & Interview Preparation (Months 5-6)

#### Month 5: Data Structures & Search

##### Week 17: Complexity, Arrays & Hashing

*   [ ] **Day 81:** Big O for time and space: O(1), O(log n), O(n), O(n log n), O(n^2), O(2^n). Best, average and worst case. Analyze loops, nested loops and recursion. <!-- d83: contains-duplicate -->
*   [ ] **Day 82:** Arrays: fixed size vs `ArrayList`, the cost of each operation. Prefix and suffix passes, and Kadane's algorithm for the maximum subarray. <!-- d84: best-time-stock product-array maximum-subarray -->
*   [ ] **Day 83:** Hashing: hash functions, collisions (chaining, open addressing), `HashMap` and `HashSet` internals. Trading memory for speed. <!-- d90: two-sum valid-anagram group-anagrams longest-consecutive -->
*   [ ] **Day 84:** Two pointers: from both ends on sorted input, or slow and fast in one direction. Why it turns O(n^2) into O(n). <!-- two-pointers: valid-palindrome two-sum-ii 3sum container-water -->
*   [ ] **Day 85:** Sliding window: fixed vs variable size. Grow the right edge, shrink the left edge while the window is invalid, and track counts in a map. <!-- sliding-window: longest-substring longest-repeating permutation-string min-window -->
*   **Weekend:**
    *   [ ] Review Big O Notation concepts thoroughly. <!-- w17-weekend-1 -->
    *   [ ] Explain the time and space complexity of every solution you wrote this week, aloud. <!-- w17-weekend-4 -->
    *   [ ] Matrix and string practice: in-place rotation, traversal by layers, marking rows and columns. <!-- matrix-weekend: rotate-image spiral-matrix set-zeroes encode-decode -->

##### Week 18: Linked Lists, Stacks & Queues

*   [ ] **Day 86:** Linked lists: singly and doubly linked, `Node` class, insert, delete, search. Iterative reversal, dummy head nodes. <!-- d85: reverse-ll merge-sorted-ll ll-cycle -->
*   [ ] **Day 87:** Harder linked lists: fast and slow pointers, finding the middle, combining techniques. An LRU cache from a hash map and a doubly linked list. <!-- ll-advanced: remove-nth reorder-list lru-cache -->
*   [ ] **Day 88:** Data Structures: Stacks (LIFO). Concept, Operations (`push`, `pop`, `peek`), Implementation using Array or LinkedList. Use cases (function calls, undo, expression evaluation). <!-- d86: valid-parentheses min-stack -->
*   [ ] **Day 89:** Monotonic stack: finding the next greater or smaller element in O(n). Evaluating expressions with a stack. <!-- d87: eval-rpn daily-temp largest-rectangle -->
*   [ ] **Day 90:** Queues (FIFO): `enqueue`, `dequeue`, `peek`, circular arrays, `ArrayDeque`. Use cases (BFS, task scheduling). A deque for the sliding window maximum. <!-- d89: sliding-max -->
*   **Weekend:**
    *   [ ] Review linked lists, stacks, queues and deques, and when to use each. <!-- w18-weekend-1 -->
    *   [ ] Implement Stack and Queue from scratch (using Array/LinkedList). <!-- w18-weekend-2 -->

##### Week 19: Sorting & Binary Search

*   [ ] **Day 91:** Bubble, selection and insertion sort: O(n^2), and insertion sort's best case. Merge sort: divide and conquer, O(n log n) time, O(n) space, stable. <!-- d102 -->
*   [ ] **Day 92:** Efficient Sorting Algorithms: Quick Sort. Divide and Conquer strategy. Implementation (recursive, partitioning), Time/Space Complexity (Average O(n log n), Worst O(n^2)), In-place sort (O(log n) space for recursion stack). Pivot selection impact. Quickselect finds the kth largest in O(n) on average. <!-- d103: kth-largest-array -->
*   [ ] **Day 93:** Comparing sorting algorithms: time, space and stability. Java's built-in sorts: `Arrays.sort()` on primitives uses dual-pivot quicksort; `Collections.sort()` and object arrays use TimSort (stable). When to use which? <!-- d104 -->
*   [ ] **Day 94:** Binary search: O(log n) on sorted input, iterative and recursive. Getting the boundaries and the stop condition right. <!-- d105: binary-search search-2d -->
*   [ ] **Day 95:** Binary search variations: rotated arrays, and searching the answer range ("what is the smallest speed that works?"). <!-- binary-search-answer: find-min-rotated search-rotated koko-bananas -->
*   **Weekend:**
    *   [ ] Review all sorting algorithms covered (implementations, complexities, stability, space). <!-- w21-weekend-1 -->
    *   [ ] Implement Merge Sort & Quick Sort from scratch. <!-- w21-weekend-2 -->
    *   [ ] Review Binary Search implementation details (handling indices, termination condition). <!-- w21-weekend-3 -->

##### Week 20: Trees, Heaps & Tries

*   [ ] **Day 96:** Trees: terminology, height, depth. Depth-first traversals: in-order, pre-order, post-order, recursive and with a stack. <!-- d94: invert-tree max-depth same-tree subtree -->
*   [ ] **Day 97:** Binary search trees: left < root < right. Search, insert, delete, and why in-order traversal is sorted. Balanced trees (AVL, red-black): why they exist. <!-- d95: validate-bst kth-smallest lca-bst -->
*   [ ] **Day 98:** Breadth-first (level-order) traversal with a queue, one level at a time. <!-- d96: level-order right-side -->
*   [ ] **Day 99:** Heaps: min and max heap, array layout, sift up and sift down, heapify, heap sort. Java's `PriorityQueue` with a `Comparator`. The top-K and two-heaps patterns. <!-- d100: top-k-frequent merge-k median-stream -->
*   [ ] **Day 100:** Tries: prefix trees, insert, search and prefix search. When a trie beats a hash set (autocomplete, wildcard search). <!-- tries: implement-trie add-search -->
*   **Weekend:**
    *   [ ] Implement DFS traversals both recursively and iteratively. <!-- w19-weekend-2 -->
    *   [ ] Review heap operations and Java's `PriorityQueue`. <!-- w20-weekend-2 -->
    *   [ ] Harder tree problems: rebuild a tree from traversals, path sums, serialization. <!-- trees-weekend: build-tree max-path-sum serialize-tree -->

#### Month 6: Algorithms, System Design & Interview Readiness

##### Week 21: Graphs & Backtracking

*   [ ] **Day 101:** Intro to Graphs: Terminology (Vertex, Edge, Directed, Undirected, Weighted, Cycle). Representation: Adjacency Matrix vs Adjacency List (Pros/Cons, Implementation). <!-- d106: clone-graph -->
*   [ ] **Day 102:** Breadth-first search on graphs: shortest path in an unweighted graph, grids as graphs, starting from many sources at once. <!-- d108: num-islands rotting-oranges pacific-atlantic -->
*   [ ] **Day 103:** Depth-first search on graphs: connected components, cycle detection, topological sort. <!-- d110: course-schedule connected-components valid-tree -->
*   [ ] **Day 104:** Backtracking: choose, explore, undo. The decision tree behind subsets, combinations and permutations, and its complexity. <!-- backtracking-1: subsets combination-sum permutations -->
*   [ ] **Day 105:** Backtracking with constraints: prune early, mark and unmark visited cells, skip duplicates. <!-- backtracking-2: word-search palindrome-partitioning n-queens -->
*   **Weekend:**
    *   [ ] Implement both BFS and DFS traversals (iterative & recursive for DFS). <!-- w22-weekend-3 -->
    *   [ ] Know the next tools: union-find, and Dijkstra with a priority queue. <!-- graphs-weekend: redundant-conn network-delay-time -->
    *   [ ] Hard mix: a trie with backtracking, and topological sort on letters. <!-- graphs-weekend-2: word-search-ii alien-dict -->

##### Week 22: Dynamic Programming, Greedy & Intervals

*   [ ] **Day 106:** Dynamic programming: overlapping subproblems and optimal substructure. From recursion to memoization to a table to two variables. <!-- dp-1: climbing-stairs house-robber house-robber-ii decode-ways -->
*   [ ] **Day 107:** Choose-or-skip problems: unbounded and 0/1 knapsack, longest increasing subsequence. Define the state in one sentence before writing code. <!-- dp-2: coin-change word-break lis partition-equal -->
*   [ ] **Day 108:** Two-dimensional DP: grids, two strings, and palindromes that expand from the center. <!-- dp-3: unique-paths lcs palindromic-substrings longest-palindromic-substring -->
*   [ ] **Day 109:** Greedy algorithms: when the best local choice is safe, and how to find a counterexample when it is not. <!-- greedy: jump-game gas-station -->
*   [ ] **Day 110:** Intervals: sort by start or end, merge overlaps, count how many overlap at once with a heap. <!-- intervals: insert-interval merge-intervals non-overlap meeting-rooms meeting-rooms-ii -->
*   **Weekend:**
    *   [ ] Re-solve this week's DP problems from a blank page, then try one new one. <!-- dp-weekend: max-product-subarray -->
    *   [ ] Bit manipulation in one sitting: AND, OR, XOR, shifts, and the `n & (n - 1)` trick. <!-- bits-weekend: number-1-bits counting-bits reverse-bits missing-number sum-two-int -->

##### Week 23: System Design & Behavioral Prep

*   [ ] **Day 111:** Introduction to System Design: Goals (Scalability, Availability, Reliability, Latency, Consistency). CAP Theorem (Consistency, Availability, Partition Tolerance - basic understanding). Trade-offs. <!-- d111 -->
*   [ ] **Day 112:** Common Components: Load Balancers (types), Databases (SQL vs NoSQL - when to use which?), Caching (Client-side, Server-side, CDN, Database; Strategies - Cache-Aside, Read-Through, Write-Through, Write-Back), Message Queues (purpose). <!-- d112 -->
*   [ ] **Day 113:** System Design Case Study Walkthrough (e.g., TinyURL): Requirements gathering, API Design, Database Schema, High-level components, Basic Scaling (read replicas, sharding concept). Focus on the process. <!-- d113 -->
*   [ ] **Day 114:** Back-of-the-envelope estimations: Calculating Storage, Bandwidth, QPS needs. API Design Best Practices (REST principles, versioning, idempotency). <!-- d114 -->
*   [ ] **Day 115:** Behavioral Questions: Importance. STAR Method (Situation, Task, Action, Result). Prepare 3-5 detailed stories covering: challenging project, teamwork/collaboration, handling conflict, failure/mistake and learning, success/achievement, dealing with ambiguity. <!-- d115 -->
*   **Weekend:**
    *   [ ] Practice outlining a System Design problem (e.g., Instagram Feed, Twitter Search - focus on components and data flow). Use a framework (e.g., Clarify -> Estimate -> API -> DB -> High-Level -> Deep Dive -> Scale/Bottlenecks). <!-- w23-weekend-1 -->
    *   [ ] Write down and refine STAR stories. Practice telling them aloud. <!-- w23-weekend-2 -->
    *   [ ] Review common behavioral questions online and think about your answers. <!-- w23-weekend-3 -->

##### Week 24: Mock Interviews & Refinement

*   [ ] **Day 116:** Mock DSA Interview (focus on 1-2 Medium problems). Get feedback on communication, problem-solving approach, coding clarity, complexity analysis. Use peer/platform (Pramp, LeetCode Mock). <!-- d116 -->
*   [ ] **Day 117:** Mock Java/Spring Conceptual Interview. Prepare questions on Core Java, Java 8, SOLID, Patterns, Spring Boot internals, REST, JPA. Get feedback on clarity and depth. <!-- d117 -->
*   [ ] **Day 118:** Mock System Design Interview (High-level discussion of a common problem). Focus on interaction, clarifying requirements, exploring trade-offs, drawing diagrams. <!-- d118 -->
*   [ ] **Day 119:** Mock Behavioral Interview. Practice answering questions using STAR method based on prepared stories. Get feedback on delivery and content. <!-- d119 -->
*   [ ] **Day 120:** Combined Mock Interview (e.g., 1 DSA + quick concepts + behavioral). Simulate a real interview round. Final review based on feedback. <!-- d120 -->
*   **Daily during Week 24:**
    *   [ ] Solve 1-2 LeetCode Medium problems (timed). <!-- w24-daily-1 -->
    *   [ ] Review concepts identified as weak during mocks. <!-- w24-daily-2 -->
    *   [ ] Refine explanation of personal projects on resume. <!-- w24-daily-3 -->
*   **Weekend:**
    *   [ ] Analyze all mock interview feedback critically. <!-- w24-weekend-1 -->
    *   [ ] Perform targeted revision of weakest areas (DSA topics, Core Java, Spring, System Design). <!-- w24-weekend-2 -->
    *   [ ] Final resume check - ensure it highlights skills learned and projects. <!-- w24-weekend-3 -->
    *   [ ] Relax and build confidence before starting active interviewing. <!-- w24-weekend-4 -->

---

**Remember:** This is a template. Adjust the pace based on your understanding. Consistency is key. Good luck!
