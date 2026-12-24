<!-- Generated from data/questions.js by scripts/build.mjs. Do not edit. -->

# Interview questions

## Week 1: Java Basics & OOP Intro

### Is Java pass-by-value or pass-by-reference?

Always pass-by-value. For an object, the value that gets copied is the reference. So a method can change the object you passed in, but assigning a new object to its parameter doesn't affect the caller's variable.

### What prints, and why?

```java
String a = "java";
String b = "java";
String c = new String("java");
System.out.println(a == b);
System.out.println(a == c);
System.out.println(a.equals(c));
```

`true`, `false`, `true`. `==` compares references. Both literals point to the same object in the string pool, while `new` creates a separate one. `equals` compares the contents. Use `equals` for objects unless you really mean "the same instance".

### What is the difference between the JVM, the JRE and the JDK?

The **JVM** runs bytecode. The **JRE** is the JVM plus the standard libraries needed to run a program. The **JDK** adds development tools such as `javac`, `jstack` and `jshell`. Bytecode is portable because each platform has its own JVM.

### In what order do constructors run when you create a subclass object?

Parent first, then child. If you don't call `super(...)` or `this(...)`, the compiler inserts `super()`, so the code won't compile if the parent has no accessible no-argument constructor. Avoid calling overridable methods from a constructor: the child's fields aren't initialized yet.

## Week 2: OOP Deep Dive & Core APIs

### What is the difference between overloading and overriding?

**Overloading** is several methods with the same name but different parameters. The compiler picks one from the declared types. **Overriding** is a subclass replacing an inherited method, picked at run time from the object's actual type. Static methods can't be overridden, only hidden.

### When would you use an abstract class instead of an interface?

Use an abstract class when related classes share state or constructor logic. Use an interface to describe a capability that unrelated classes can have. A class can implement many interfaces but extend only one class. Interfaces can have `default` and `static` methods since Java 8, but still no instance fields.

### Checked or unchecked exceptions: what is the difference, and which would you use?

**Checked** exceptions (such as `IOException`) must be caught or declared, and suit problems the caller can recover from. **Unchecked** ones extend `RuntimeException` and usually signal a bug or something the caller can't fix. Most Spring code uses unchecked exceptions and handles them in one place.

### Why is `String` immutable?

It lets the string pool share instances safely, makes strings thread-safe, and lets them cache their hash code, which makes them good map keys. It also stops a value such as a file path from changing after it has been checked. For repeated changes, use `StringBuilder`. `StringBuffer` is the synchronized, slower version.

### What does this method return?

```java
static int f() {
  try {
    return 1;
  } finally {
    return 2;
  }
}
```

`2`. The `finally` block runs before the method returns, and its own `return` replaces the first one. It would also silently swallow any exception thrown in `try`, so never return from `finally`.

## Week 3: Collections Framework

### How does `HashMap` work internally?

It keeps an array of buckets. The key's `hashCode()` picks the bucket, and `equals()` finds the right entry inside it. Entries that collide form a linked list, which becomes a red-black tree once it reaches about 8 entries in a table of at least 64 buckets. When the map is more than 75% full by default, the array doubles. Lookups are O(1) on average.

### What happens if you override `equals()` but not `hashCode()`?

Two equal objects will usually have different hash codes, so they land in different buckets. A `HashSet` can then hold duplicates, and `map.get()` can miss a key that is there. The contract: equal objects must have equal hash codes. The reverse isn't required.

### `ArrayList` or `LinkedList`: which would you pick?

Almost always `ArrayList`. It has O(1) access by index, and its contiguous memory is fast to iterate. `LinkedList` is O(n) to reach an index, so inserting in the middle is slow too, unless you already hold an iterator there. For a queue or stack, `ArrayDeque` is usually better than both.

### Why can this throw `ConcurrentModificationException`, and how do you fix it?

```java
for (String s : list) {
  if (s.isBlank()) list.remove(s);
}
```

The loop uses an iterator, which notices that the list was changed behind its back. Use `removeIf`, or call `remove()` on the iterator itself. The check is best-effort, so don't rely on the exception being thrown.

```java
list.removeIf(String::isBlank);
```

### `Comparable` or `Comparator`?

`Comparable` is implemented by the class itself and defines its one natural order through `compareTo`. A `Comparator` is a separate object, so you can have many orders, including for classes you don't own. For example: `Comparator.comparing(User::age).thenComparing(User::name)`.

## Week 4: Java 8 Features (Part 1)

### What is a functional interface?

An interface with exactly one abstract method, so a lambda or method reference can implement it. It can still have `default` and `static` methods. `@FunctionalInterface` is optional and makes the compiler check the rule. Know these: `Function`, `Predicate`, `Consumer` and `Supplier`.

### Why can a lambda only use local variables that are effectively final?

The lambda captures a copy of the variable's value, and it may run later or on another thread. If the variable could change, the copy and the original would disagree. Instance and static fields aren't restricted, because they are read through the object or class.

### What does this print?

```java
Stream.of("a", "b")
  .peek(System.out::println)
  .filter(s -> s.equals("a"));
```

Nothing. Intermediate operations such as `peek`, `filter` and `map` are lazy. They run only when a terminal operation such as `toList()`, `count()` or `forEach()` asks for results. A stream can also be used only once.

### What is the difference between `map` and `flatMap`?

`map` turns each element into exactly one result. `flatMap` turns each element into a stream and joins them into one. If each order has a list of items, `orders.stream().map(Order::items)` gives a stream of lists, while `orders.stream().flatMap(o -> o.items().stream())` gives one stream of items.

## Week 5: Java 8 Features (Part 2) & Concurrency Intro

### What is the difference between `orElse` and `orElseGet` on an `Optional`?

The argument to `orElse` is always evaluated, even when the value is present. `orElseGet` takes a supplier and calls it only when the `Optional` is empty. It matters when the fallback is expensive or has side effects, such as a database call.

### What is the difference between calling `start()` and `run()` on a `Thread`?

`start()` creates a new thread that then calls `run()`. Calling `run()` yourself is an ordinary method call on the current thread, so nothing runs in parallel. Calling `start()` twice on the same thread throws `IllegalThreadStateException`.

### What does `synchronized` lock on?

On an instance method, it locks `this`. On a static method, it locks the `Class` object. In a block, it locks the object you name. So a static and an instance synchronized method don't block each other. It gives both mutual exclusion and visibility: the next thread to take the same lock sees your changes.

### How would you count the words in a list with streams?

Group by the word itself and count each group. The result is a `Map<String, Long>`.

```java
Map<String, Long> counts = words.stream()
  .collect(Collectors.groupingBy(
    Function.identity(), Collectors.counting()));
```

### When is a parallel stream a bad idea?

When the data is small, the work per element is tiny, the lambda blocks on I/O, or it changes shared state. By default all parallel streams share one common pool, so blocking in one can slow down others. Measure before using it.

## Week 6: Advanced Java & Concurrency

### Why isn't `volatile` enough to make `count++` thread-safe?

`volatile` guarantees that threads see the latest value, but `count++` is three steps: read, add, write. Two threads can read the same value and lose an update. Use `AtomicInteger.incrementAndGet()`, or a lock. `volatile` suits a simple flag written by one thread and read by others.

### A task is submitted to a `ThreadPoolExecutor`. How does it decide what to do?

Below the core size, it starts a new thread. Otherwise it puts the task in the queue. Only when the queue is full does it add threads up to the maximum size. After that, the rejection policy applies. `Executors.newFixedThreadPool` has an unbounded queue, so under heavy load it can run out of memory instead of rejecting work.

### How is `ConcurrentHashMap` better than `Collections.synchronizedMap`?

`synchronizedMap` uses one lock for everything. `ConcurrentHashMap` doesn't block reads and locks only the affected bucket on writes. It doesn't allow null keys or values. Calling `get` and then `put` is still a race, so use atomic methods such as `computeIfAbsent` and `merge`.

### What is type erasure?

Generic types are checked by the compiler and then mostly removed, so at run time `List<String>` and `List<Integer>` are the same class. That's why you can't write `new T()` or `obj instanceof List<String>` on a plain `Object`, or overload two methods that differ only in the type argument.

### When do you use `? extends T` and when `? super T`?

Remember PECS: producer `extends`, consumer `super`. If you only read values from a collection, use `List<? extends Number>`. If you only add values to it, use `List<? super Integer>`. If you do both, use the exact type.

### What is the difference between `Runnable` and `Callable`?

`Runnable.run()` returns nothing and can't throw checked exceptions. `Callable.call()` returns a value and can. Submitting a `Callable` to an `ExecutorService` gives you a `Future`; if the task failed, `get()` throws an `ExecutionException` wrapping the cause.

## Week 7: JVM Internals & Modern Java

### What lives on the heap and what lives on the stack?

Objects and arrays live on the heap, shared by all threads. Each thread has its own stack, with a frame per method call holding local variables and references. Endless recursion causes `StackOverflowError`. Too many live objects cause `OutOfMemoryError`. Class metadata lives in metaspace, outside the heap.

### How does the garbage collector decide what to remove?

By reachability, not by counting references. It starts from GC roots, such as local variables on thread stacks and static fields, and keeps everything it can reach. Two objects that only point to each other are therefore collected. Most objects die young, so generational collectors clean the young generation often and the old one rarely.

### How can Java have a memory leak, and how would you find one?

Objects you no longer need are still reachable: a static map that only grows, listeners never removed, or a `ThreadLocal` not cleared in a thread pool. The sign is memory that stays higher after each full collection. Take a heap dump, open it in VisualVM or Eclipse MAT, and see what is holding the largest objects.

### What is a deadlock, and how do you prevent one?

Two threads each hold a lock the other needs, so neither can continue. The usual fix is to always take locks in the same order. Other options: hold fewer locks, or use `ReentrantLock.tryLock` with a timeout. A thread dump from `jstack` reports the deadlocked threads.

### What is the difference between `thenApply` and `thenCompose`?

Use `thenApply` when the next step returns a plain value. Use `thenCompose` when it returns another `CompletableFuture`, so you don't end up with a future inside a future. It's the same idea as `map` and `flatMap`. To combine two independent futures, use `thenCombine`.

### What problem do virtual threads solve?

They are cheap threads managed by the JVM (final in Java 21). When one blocks on I/O, it frees the underlying OS thread for other work, so you can write simple blocking code and still handle many thousands of requests. They don't make CPU-heavy work faster, and you shouldn't pool them.

### What is a record, and when would you not use one?

A short way to declare a class that just carries data. You get a constructor, accessors, `equals`, `hashCode` and `toString`. The fields are final, though a list inside one can still change. Records suit DTOs. They don't work as JPA entities, which need a no-argument constructor and non-final state.

## Week 8: SOLID Principles

### Explain SOLID in one sentence each.

**S**: a class has one reason to change. **O**: add behavior by adding code, not by editing working code. **L**: a subclass can stand in for its parent without surprises. **I**: many small interfaces beat one large one. **D**: depend on abstractions, not on concrete classes.

### Give an example that breaks the Liskov Substitution Principle.

`Square extends Rectangle`, where setting the width also changes the height. Code that sets a width of 5 and a height of 4 expects an area of 20 and gets 16. Another is a subclass that throws `UnsupportedOperationException` for an inherited method. Usually the fix is a shared interface instead of inheritance.

### Is dependency inversion the same as dependency injection?

No. **Dependency inversion** is the principle: high-level code depends on an abstraction, not on a concrete class. **Dependency injection** is a technique: something outside the class supplies what it needs. Spring does the injection, but if you inject concrete classes everywhere, you haven't inverted much.

### Why prefer composition over inheritance?

Inheritance ties a class to its parent's internals, so a change in the parent can break it, and you get only one parent. With composition, a class holds another object and uses its public methods, so parts can be swapped and tested separately. Use inheritance for a true "is-a" relationship.

## Week 9: Design Patterns (Part 1): Creational & Structural

### How would you write a thread-safe singleton?

An `enum` with one constant is the simplest, and it is safe against reflection and serialization. The static holder is a good lazy alternative, because the JVM initializes a class once, when it is first used. The main drawback of singletons is hidden global state that makes tests harder.

```java
class Config {
  private Config() {}
  private static class Holder {
    static final Config INSTANCE = new Config();
  }
  static Config get() { return Holder.INSTANCE; }
}
```

### Factory Method or Abstract Factory: what is the difference?

**Factory Method** creates one kind of product and lets a subclass decide which class to use. **Abstract Factory** creates a whole family of products that belong together, such as a button and a menu in the same theme. An Abstract Factory is often built from several factory methods.

### When is the Builder pattern worth it?

When an object has many parameters, especially optional ones or several of the same type that are easy to mix up. It keeps the object immutable, names each value, and gives you one place to validate in `build()`. For two or three required fields, a constructor or a record is simpler.

### Decorator and Proxy both wrap an object. What is the difference?

The intent. A **Decorator** adds behavior, and the caller often stacks several, as in `new BufferedReader(new FileReader(f))`. A **Proxy** controls access to the object, for lazy loading, security or transactions, usually without the caller knowing. Spring's `@Transactional` works through a proxy.

## Week 10: Design Patterns (Part 2): Structural & Behavioral

### Strategy or Template Method: how do you choose?

**Strategy** uses composition: you pass in the algorithm and can swap it at run time. **Template Method** uses inheritance: the parent fixes the order of steps and subclasses fill some in. Prefer Strategy, which in modern Java can be just a lambda. Use Template Method when the skeleton must not change.

### Where have you seen the Observer pattern in Spring?

In application events. You publish with `ApplicationEventPublisher`, and any `@EventListener` method reacts, so the publisher doesn't know its listeners. Listeners run in the same thread by default. `@TransactionalEventListener` waits until the transaction commits, which suits things like sending an email.

### A method has a long `if/else` chain on payment type. How would you improve it?

Give each type its own class behind a `PaymentHandler` interface, and look the right one up in a map. A new type then means a new class, not an edit to the method, which follows the Open/Closed Principle. In Spring you can inject all the handlers as a list. For two stable cases, keep the `if`.

## Week 11: SQL & Databases

### What is the difference between `WHERE` and `HAVING`?

`WHERE` filters rows before they are grouped. `HAVING` filters groups afterwards, so it can use aggregates such as `COUNT(*)`. Put a condition in `WHERE` whenever you can, because fewer rows then need grouping.

### This should list every customer with their paid orders, if any. Why are some customers missing?

```sql
SELECT c.name, o.id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.status = 'PAID';
```

For a customer with no orders, `o.status` is `NULL`, so the `WHERE` removes the row and the `LEFT JOIN` behaves like an inner join. Move the condition into the `ON` clause.

```sql
SELECT c.name, o.id
FROM customers c
LEFT JOIN orders o
  ON o.customer_id = c.id AND o.status = 'PAID';
```

### Write a query for the second highest salary.

Take the highest salary below the maximum. It handles ties, and gives `NULL` if there is no second salary. For the Nth highest, use `DENSE_RANK()` in a subquery and filter on the rank.

```sql
SELECT MAX(salary) FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);
```

### `ROW_NUMBER`, `RANK` and `DENSE_RANK`: how do they treat ties?

For the values 90, 80, 80, 70: `ROW_NUMBER` gives 1, 2, 3, 4, with the tie broken arbitrarily. `RANK` gives 1, 2, 2, 4, leaving a gap. `DENSE_RANK` gives 1, 2, 2, 3, with no gap.

### Why might `WHERE id NOT IN (SELECT manager_id FROM employees)` return no rows at all?

If the subquery returns even one `NULL`, no row can pass. Comparing with `NULL` gives unknown, not true, so the database can never be sure the id isn't in the list. Use `NOT EXISTS`, or filter out the nulls in the subquery.

### You added an index, but the query is still slow. What do you check?

Run `EXPLAIN` to see if the index is used. Common reasons it isn't: a function around the column (`LOWER(email)`), a leading wildcard (`LIKE '%abc'`), filtering on the second column of a composite index without the first, or a condition that matches most of the table. The table's statistics may also be out of date.

### Why not index every column?

Every insert and delete has to update the indexes too, and so do many updates. Indexes also take disk space and memory. Index the columns you filter, join and sort on. An index on a column with only a few distinct values, such as a boolean, rarely helps on its own.

### Name the transaction isolation levels and what each one prevents.

**Read Uncommitted**: nothing. **Read Committed**: dirty reads. **Repeatable Read**: also non-repeatable reads. **Serializable**: also phantom reads, as if transactions ran one at a time. That's the SQL standard; databases may do more, and PostgreSQL's Repeatable Read also prevents phantoms. Stricter levels mean more waiting or more retries.

### Two users edit the same record. Optimistic or pessimistic locking?

**Optimistic**: keep a version number and reject the save if it has changed. In JPA that's `@Version`. It suits rare conflicts and web forms. **Pessimistic**: lock the row when reading it, with `SELECT ... FOR UPDATE`. It suits frequent conflicts and short transactions, but others have to wait, and deadlocks are possible.

### What is normalization, and when would you break it?

Storing each fact once, so updates can't leave copies that disagree. In third normal form, every non-key column depends on the key and nothing else. You might denormalize a read-heavy query, for example by storing an order total, but then you have to keep the copy correct. Normalize first and measure before changing it.

## Week 12: Spring Framework & Spring Boot Introduction

### What are inversion of control and dependency injection in Spring?

**Inversion of control** means the container creates your objects and manages their lifecycle, instead of your code doing it. **Dependency injection** is how it does that: a class declares what it needs and Spring supplies it. The result is loosely coupled code that is easy to test with fakes.

### Why is constructor injection preferred over field injection?

Dependencies are visible, can be `final`, and can't be missing once the object exists. You can create the class in a plain unit test without Spring. A constructor with ten parameters also tells you the class does too much. Circular dependencies fail at startup instead of hiding.

### Are Spring singleton beans thread-safe?

Not automatically. There is one instance per container, and many request threads use it at once. It's safe if it has no changing state, which is why services normally hold only injected dependencies. Keep per-request data in local variables, not in fields.

### What is the difference between `@Component` and `@Bean`?

`@Component` goes on your own class, and component scanning finds it. `@Bean` goes on a method in a `@Configuration` class whose return value becomes the bean. Use `@Bean` for classes you can't annotate, such as library classes, or when creating the object takes some logic.

### How does Spring Boot auto-configuration work?

`@SpringBootApplication` includes `@EnableAutoConfiguration`, which loads configuration classes listed by the libraries on your classpath. Each applies only if its conditions hold, such as `@ConditionalOnClass` or `@ConditionalOnMissingBean`. So if you define your own bean, the default usually steps aside. Run with `--debug` to see what matched.

### You inject a prototype bean into a singleton. How many instances do you get?

One. The singleton is created once, so its dependency is injected once. To get a new instance each time, inject an `ObjectProvider<T>` and call `getObject()`, or use `@Lookup` or a scoped proxy.

## Week 13: Spring Boot Web (REST APIs)

### What happens when a request reaches a Spring MVC application?

It passes through the servlet filters, then reaches the `DispatcherServlet`. A handler mapping finds the controller method, and interceptors run. Arguments are bound, with the JSON body converted by Jackson. Your method runs, and its return value is written back as JSON. Exceptions go to `@ExceptionHandler` methods.

### `POST`, `PUT` or `PATCH`: which is idempotent?

**PUT** is: it replaces the resource, so repeating the request gives the same state. **POST** isn't: it usually creates something new each time. **PATCH** changes part of a resource and isn't guaranteed to be. It matters because clients and proxies may retry idempotent requests after a timeout.

### When do you use `@PathVariable` and when `@RequestParam`?

Use a path variable to identify a resource: `/orders/42`. Use a request parameter for optional things such as filters, sorting and paging: `/orders?status=PAID&page=2`. Use `@RequestBody` for the data you create or update.

### Why not return JPA entities directly from a controller?

Your API would change whenever a table does. You could expose fields such as a password hash, trigger lazy loading while writing JSON, or loop forever on two entities that refer to each other. Accepting entities as input also lets clients set fields they shouldn't. Map to a DTO, often a record.

## Week 14: Spring Data JPA & Transactions

### What is the N+1 query problem, and how do you fix it?

You load N orders with one query, then touching each order's customer runs one more query per order. Spot it by logging SQL. Fix it by fetching what you need in one query with `JOIN FETCH` or `@EntityGraph`, by batching with `@BatchSize`, or by selecting a DTO. Switching to `EAGER` doesn't reliably fix it.

```java
@Query("select o from Order o join fetch o.customer")
List<Order> findAllWithCustomer();
```

### What causes `LazyInitializationException`?

You touched a lazy relationship after the persistence context was closed, usually outside the transaction. Load what you need inside the transaction with `JOIN FETCH` or `@EntityGraph`, or map to a DTO there. Turning everything `EAGER` hides the error and creates slow queries.

### Why doesn't the transaction start here?

```java
@Service
class OrderService {
  public void importAll(List<Order> orders) {
    orders.forEach(this::save);
  }
  @Transactional
  public void save(Order order) { /* ... */ }
}
```

`@Transactional` works through a proxy around the bean. A call through `this` never goes through the proxy, so the annotation is ignored. Move `save` to another bean, or put `@Transactional` on `importAll` if everything should succeed or fail together.

### Which exceptions roll back a Spring transaction?

By default, unchecked exceptions and errors do, and checked exceptions don't. Change that with `@Transactional(rollbackFor = Exception.class)`. If you catch the exception inside the method and don't rethrow it, Spring never sees it and commits.

### What is the difference between `REQUIRED` and `REQUIRES_NEW`?

`REQUIRED`, the default, joins the current transaction or starts one. `REQUIRES_NEW` pauses the current one and runs in its own, so it commits even if the outer one fails. That suits an audit log. It needs a second database connection, so overusing it can exhaust the pool.

### Why is an entity saved even though you never called `save()`?

Dirty checking. An entity loaded inside a transaction is managed: Hibernate remembers its original state, compares it when the transaction ends, and writes the changes. `save()` is needed for new entities, and for ones that were detached.

## Week 15: Production-Ready Spring Boot & Security

### How do you handle errors consistently across a REST API?

One `@RestControllerAdvice` class with `@ExceptionHandler` methods that map each exception to a status and a standard body. Spring supports the `ProblemDetail` format for that. Log the details on the server, and never send stack traces to the client.

### When do you use `@SpringBootTest`, `@WebMvcTest` and plain JUnit?

Plain JUnit with Mockito for business logic: fast, no Spring. `@WebMvcTest` for one controller: routing, validation, JSON and status codes, with services mocked. `@DataJpaTest` for repositories. `@SpringBootTest` starts the whole application, so keep it for a few end-to-end checks.

### How does Spring Security protect a request?

Before the request reaches a controller, it passes through a chain of servlet filters. One reads the credentials and stores an `Authentication` in the `SecurityContext`; a later one checks whether that user may access the URL. You set the rules in a `SecurityFilterChain` bean. `@PreAuthorize` adds checks on methods.

### What is the difference between 401 and 403?

**401 Unauthorized** means "I don't know who you are": credentials are missing, wrong or expired, so logging in may help. **403 Forbidden** means "I know who you are, and you may not do this". Logging in again won't change it.

### How does JWT authentication work, and what is its weak point?

After login, the server returns a signed token with the user's id, roles and expiry. The client sends it with each request, and the server checks the signature without looking up a session. The payload is only encoded, not encrypted, so put no secrets in it. The weak point is revocation: a token stays valid until it expires, so keep access tokens short-lived and use refresh tokens.

### How should passwords be stored?

As a hash from a slow algorithm made for passwords, such as BCrypt or Argon2, with a different salt for each user. Never in plain text, never encrypted, and not with a fast hash like SHA-256, which is cheap to guess against. In Spring, use a `PasswordEncoder`. BCrypt stores the salt inside the hash.

### Many tutorials disable CSRF protection. When is that safe?

When the browser doesn't send the credentials by itself, for example a token your code puts in the `Authorization` header. CSRF works because browsers attach cookies automatically. So if your session or JWT is in a cookie, keep the protection on.

## Week 16: Microservices, Kafka & Docker

### When would you not use microservices?

With a small team, a new product, or boundaries that aren't clear yet. You trade simple method calls for network failures, data spread over several databases, and more to deploy and monitor. Start with a well-structured monolith, and split out a part when it needs to scale or ship on its own.

### How does a circuit breaker work?

It watches calls to another service. **Closed**: calls go through. After too many failures it becomes **open**: calls fail at once, so your threads aren't stuck waiting and the other service can recover. After a pause it is **half-open**: a few test calls decide whether to close again. Always use it with timeouts.

### An order touches three services with separate databases. How do you keep them consistent?

With a saga: each service commits its own local transaction and triggers the next step. If one fails, the earlier steps are undone by compensating actions, such as refunding a payment. Services can react to each other's events (choreography), or one coordinator can lead (orchestration). The data is eventually consistent, so show states like "pending".

### You save an order and publish an event. What can go wrong, and what fixes it?

The app can crash between the two, so the order exists but the event is lost, or the other way round. With a transactional outbox, you write the event to a table in the same transaction as the order. A separate process then sends it to the broker. It may send twice, so consumers must handle duplicates.

### How do you keep messages in order in Kafka?

Order is guaranteed only within one partition. Give related messages the same key, such as the order id, and they go to the same partition. Within a consumer group, only one consumer reads each partition. Adding partitions later changes which partition a key maps to.

### A topic has 3 partitions and your consumer group has 5 consumers. What happens?

Three consumers get one partition each, and two sit idle. The number of partitions is the limit on parallel work within a group. A different group gets its own copy of every message.

### Your consumer processed the same message twice. Why, and what do you do?

With at-least-once delivery, a consumer that crashes after doing the work but before committing its offset gets the message again. Make the work idempotent: record the message id in the same database transaction as the change and skip ids you've seen, or use an operation that is safe to repeat, such as "set status to PAID".

### What is the difference between a Docker image and a container?

An image is a read-only template built from layers. A container is a running instance of it, with a thin writable layer that is lost when the container is removed. Keep data in volumes. In a Dockerfile, copy the dependency files before the source, so a code change doesn't download every dependency again.

## Week 17: Complexity, Arrays & Hashing

### Why is adding to an `ArrayList` O(1) if it sometimes copies the whole array?

Because copies are rare. The array grows by about half each time, so many cheap adds pay for each copy. Averaged out, that's constant time per add, called amortized O(1). A single add can still be O(n).

### How do you recognize a sliding window problem?

It asks for the longest, shortest or best **contiguous** part of an array or string that meets a condition, and growing or shrinking the window changes the condition in a predictable way. Each element enters and leaves once, so it's O(n). If negative numbers break that for sums, use prefix sums with a hash map.

## Week 18: Linked Lists, Stacks & Queues

### How do you detect a cycle in a linked list without extra memory?

Floyd's algorithm: one pointer moves one step, another moves two. If there is a cycle, the fast one catches the slow one. If it reaches `null`, there isn't. O(n) time, O(1) space.

### How would you design an LRU cache with O(1) operations?

A hash map from key to node, plus a doubly linked list ordered by use. A read moves the node to the front, and a full cache evicts from the back. In Java, `LinkedHashMap` with access order and `removeEldestEntry` does this, but interviewers usually want to see you build it.

## Week 19: Sorting & Binary Search

### What is wrong with `int mid = (low + high) / 2`?

`low + high` can exceed the largest `int` and become negative, which crashes on a very large array. Use `low + (high - low) / 2`.

### Quicksort or merge sort?

Merge sort is always O(n log n) and stable, but needs O(n) extra space. Quicksort sorts in place and is usually faster in practice, but its worst case is O(n^2) with bad pivots, and it isn't stable. Java uses a dual-pivot quicksort for primitives and TimSort, which is stable, for objects.

## Week 20: Trees, Heaps & Tries

### How do you find the K largest of N numbers without sorting everything?

Keep a min-heap of size K. Add each number, and remove the smallest when the heap grows past K. What remains are the K largest. That's O(N log K) time and O(K) space, and it works on a stream. Quickselect is O(N) on average if everything fits in memory.

### Why isn't it enough to check that each node is greater than its left child and less than its right child?

Every node in the left subtree must be smaller, not just the direct child. A grandchild can break the rule while each parent-child pair looks fine. Pass a minimum and maximum down the tree, or check that an in-order traversal is strictly increasing.

## Week 21: Graphs & Backtracking

### When do you use BFS and when DFS?

**BFS** for the shortest path when every edge costs the same, and for anything level by level. **DFS** for exploring all paths, finding cycles, and topological sort. Both are O(V + E). BFS can use a lot of memory on wide graphs, and recursive DFS can overflow the stack on deep ones. With different edge weights, use Dijkstra.

### How do you find a valid order for tasks that depend on each other?

Topological sort. Count the incoming edges of each task and start with those that have none. Take one, reduce the count of the tasks that depend on it, and add any that reach zero. If you can't process every task, there is a cycle and no valid order exists.

## Week 22: Dynamic Programming, Greedy & Intervals

### How do you recognize a dynamic programming problem?

It asks for a count, a minimum, a maximum or whether something is possible, and a brute-force recursion solves the same subproblem many times. Say the state in one sentence ("`dp[i]` is the fewest coins that make `i`"), write the recurrence and the base case, then choose memoization or a table.

### How do you know whether greedy works or you need DP?

Greedy works only if you can argue that the best local choice never hurts later. Try to break it with a small example. For the coins 1, 3 and 4 and the amount 6, taking the largest first gives 4+1+1, but 3+3 is better, so that needs DP.

## Week 23: System Design & Behavioral Prep

### What does the CAP theorem really say?

When the network splits a distributed system into parts that can't talk, you must choose. Stay **consistent** and refuse some requests, or stay **available** and risk stale answers. Partitions happen, so you can't opt out. Without a partition, the everyday trade-off is between consistency and latency.

### Explain cache-aside and its main problem.

Read from the cache; on a miss, read the database and store the result. On a write, update the database, then delete the cached entry. The main problem is stale data, so also set an expiry time. Watch for a popular key expiring and sending every request to the database at once.

### How do you choose between SQL and NoSQL?

Start with SQL if the data has relationships, needs transactions, or will be queried in ways you can't predict. Consider NoSQL for very high write volume, flexible documents, or simple lookups by key at large scale. Base it on how the data is accessed, and say what you give up.

### A client times out on a payment request and retries. How do you avoid charging twice?

The client sends a unique idempotency key with the request. The server stores the key with the result, protected by a unique constraint. When the same key arrives again, it returns the saved result instead of charging again.

### "Design a URL shortener." What do you do first?

Ask before drawing: what features, how many users, more reads or more writes? Estimate the traffic and storage. Then sketch the API, the data model and the main components. Go deep on one or two hard parts, such as generating unique short codes and caching reads. Finish with bottlenecks, and explain your trade-offs as you go.

### Tell me about a time you disagreed with a teammate.

Pick a real technical disagreement, and use STAR. Show that you understood their view, used facts such as a test or a prototype, and supported the final decision even if it wasn't yours. Keep it to about two minutes, don't blame anyone, and end with the result and what you learned.

### Tell me about a mistake you made.

Choose a real mistake with a real effect, not a hidden strength. Say what happened, take responsibility, and explain how you fixed it. Spend the most time on what you changed afterwards, such as an added test, alert or review step. That is what the interviewer is listening for.
