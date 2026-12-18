/* Original beginner-friendly lesson library. Each entry expands into a complete lesson page. */
(() => {
  'use strict';
  const paths = [
    ['html','html5','HTML5',[
      ['Meet the web & HTML','HTML gives a web page its structure. Browsers read HTML tags and turn them into headings, paragraphs, links, images, and other elements.','Tags wrap content in angle brackets; most have an opening and closing tag.','Try identifying the parts of a page before adding style.',['HTML describes meaning and structure.','Elements are made from tags and content.','Browsers render HTML into a page.'],'What does HTML mainly describe?',['Page structure and meaning','The computer hardware','Only colors'],0],
      ['Your first HTML page','A basic document starts with a doctype and an html element. Inside it, head stores page information and body holds visible content.','Save the file with an .html ending, then open it in your browser.','Change the heading and refresh to see your edit.',['Use a doctype at the top.','Put visible content inside body.','Use UTF-8 for reliable text.'],'Where does visible page content belong?',['Inside body','Inside title only','After the closing html tag'],0],
      ['Headings & paragraphs','Headings organize a page into a clear outline. Use h1 for the main topic, then h2 and h3 for nested sections.','Paragraph elements are for ordinary blocks of text, not spacing.','A helpful outline makes a page easier to scan and navigate.',['Use heading levels in order.','Keep one main h1 for the page topic.','Use p for paragraphs.'],'Which element represents the main page heading?',['h1','h6','p'],0],
      ['Links & navigation','The anchor element creates a link. Its href tells the browser where to go, while the link text explains the destination.','Links can point to another web page, a file, an email address, or a section id.','Make link text meaningful so people know what opens.',['Use a for links.','Put the destination in href.','Use descriptive link text.'],'Which attribute stores a link destination?',['href','src','alt'],0],
      ['Images & alt text','The img element places an image in a page. Its src points to the image file and alt gives a text alternative.','Alt text helps people using screen readers and appears if the image cannot load.','Describe useful image content briefly; use an empty alt for decoration.',['img is a void element.','src points to the image.','alt communicates its meaning.'],'Why is alt text useful?',['It describes image content to users who cannot see it.','It changes image colors.','It makes a file download faster.'],0],
      ['Lists & page structure','Use an unordered list when order does not matter and an ordered list when steps or ranking do matter.','Each list item belongs inside ul or ol. Lists make related information easier to scan.','Use nested lists only when the information truly has levels.',['ul makes a bullet list.','ol makes a numbered list.','li represents one list item.'],'Which list is best for numbered recipe steps?',['ol','ul','dl only'],0],
      ['Forms & buttons','Forms collect information from people. Labels describe fields, inputs accept values, and buttons let users submit or perform an action.','Connect each label to an input with matching for and id values.','Choose an input type that matches the information you need.',['Labels improve clarity and accessibility.','Use name attributes for submitted values.','Buttons should say what they do.'],'How do you connect a label to an input?',['Match label for with input id','Put the label after the form','Use the input placeholder as its id'],0],
      ['Semantic HTML','Semantic elements communicate the purpose of page regions. Header, nav, main, article, and footer tell browsers and assistive tools how content is organized.','Prefer an element with a clear meaning over a generic div when it fits.','Good structure improves navigation and makes code easier to maintain.',['Semantic HTML adds meaning.','A page usually has one main region.','Choose tags by purpose, not appearance.'],'Which element should hold the page’s primary content?',['main','span','aside for every section'],0]
    ]],
    ['css','css3','CSS3',[
      ['CSS selectors & rules','CSS controls how HTML looks. A rule has a selector that chooses elements and declarations that set their styles.','Each declaration pairs a property with a value, such as color and rebeccapurple.','Start with clear selectors, then add only the styles you need.',['Selectors target elements.','Declarations use property: value.','Rules are grouped inside braces.'],'Which part of a CSS rule chooses elements?',['The selector','The property value','The semicolon'],0],
      ['Colors & typography','CSS color properties style text and backgrounds. Typography settings such as font-family, font-size, and line-height shape comfortable reading.','Use strong contrast and a sensible fallback font stack.','Test text at different sizes and on small screens.',['Use color for text and background-color for fills.','Line-height affects readability.','Provide fallback fonts.'],'What does line-height control?',['Vertical spacing between lines','The width of a border','The text alignment'],0],
      ['The box model','Every element is a box made of content, padding, border, and margin. Padding adds room inside the border; margin adds space outside it.','The default content-box sizing adds padding and border to the declared width.','Setting box-sizing to border-box makes sizing easier to predict.',['Content is the inner area.','Padding sits inside the border.','Margin is outside the border.'],'Which part creates space outside an element’s border?',['Margin','Padding','Content'],0],
      ['Spacing & borders','CSS spacing properties let you give elements breathing room. Padding and margin can be set for all sides or individually.','Borders add a visible edge and can have width, style, and color.','Use consistent spacing values to create a calm visual rhythm.',['Margin separates neighboring boxes.','Padding separates content from its edge.','Border needs a style such as solid.'],'Which shorthand sets padding on all four sides?',['padding','outline','gap only'],0],
      ['Flexbox foundations','Flexbox lays items out along a main axis and a cross axis. Set display:flex on a container to arrange its direct children.','Use justify-content for the main axis and align-items for the cross axis.','Flexbox is especially useful for rows, navigation, and centered content.',['The parent is the flex container.','Children become flex items.','Direction chooses row or column.'],'Which property aligns flex items on the main axis?',['justify-content','align-items','font-weight'],0],
      ['CSS Grid basics','Grid divides a container into rows and columns. It is useful when a layout needs control in two dimensions.','Define tracks with grid-template-columns and grid-template-rows.','The repeat and minmax functions help build flexible grids.',['Grid handles rows and columns together.','gap sets space between tracks.','Grid items are direct children.'],'Which property defines grid columns?',['grid-template-columns','flex-direction','text-align'],0],
      ['Responsive design','Responsive layouts adapt to different screen sizes and input types. Flexible widths, wrapping layouts, and media queries help content fit phones and desktops.','Start with readable mobile styles, then add changes at wider breakpoints.','Test by resizing the browser and checking for overflow.',['Use viewport meta for mobile scaling.','Media queries apply conditional styles.','Prefer flexible dimensions.'],'What does a media query do?',['Applies CSS when a condition matches','Adds content to HTML','Runs JavaScript after a click'],0],
      ['Transitions & animation','Transitions smoothly interpolate property changes, often when a user hovers or focuses an item. Keyframe animations can repeat more elaborate sequences.','Animate transform and opacity when possible for smooth rendering.','Keep motion subtle and respect reduced-motion preferences.',['Transitions need a changed property.','Keyframes describe animation stages.','Reduced motion is an accessibility preference.'],'Which properties are usually efficient to animate?',['transform and opacity','width and left on many elements','font-family and content'],0],
      ['Pseudo-classes','Pseudo-classes style an element in a particular state. Examples include hover, focus-visible, checked, and first-child.','They are added to a selector with a single colon.','Include a visible keyboard focus style so interactive pages are usable without a mouse.',[':hover applies while pointer is over an item.',':focus-visible highlights keyboard focus.',':checked targets selected controls.'],'Which pseudo-class can style a focused keyboard control?',[':focus-visible',':visited only',':root'],0],
      ['Putting it all together','A polished page combines semantic HTML, reusable CSS rules, and responsive layout choices. Build the structure first, then refine styles and interactions.','Keep related styles together and use clear class names.','Check the page at multiple sizes and with keyboard navigation before calling it done.',['Structure before decoration.','Reuse consistent spacing and colors.','Test responsiveness and accessibility.'],'What is a sensible first step when building a page?',['Create its semantic structure','Add every animation first','Set random margins until it fits'],0]
    ]],
    ['javascript','javascript','JavaScript',[
      ['Meet JavaScript','JavaScript adds behavior to web pages. It can respond to clicks, update content, calculate values, and communicate with services.','The browser runs JavaScript from a script element or a separate .js file.','Start with small changes and inspect the browser console when something is unexpected.',['JavaScript can update the page.','The browser executes JS.','Scripts can be external files.'],'What is JavaScript commonly used for on a page?',['Adding behavior and interaction','Defining HTML tags','Replacing the browser'],0],
      ['Variables & values','Variables give names to values so code can reuse them. Use const when a binding should not be reassigned and let when it will change.','Strings, numbers, booleans, null, and undefined are common values.','Choose names that explain what a value represents.',['const prevents reassignment.','let allows reassignment.','Values have different data types.'],'Which keyword is a good default for a value you will not reassign?',['const','var only','repeat'],0],
      ['Strings & numbers','Strings hold text and numbers represent numeric values. Template literals use backticks to combine text with expressions.','JavaScript can convert values, so be clear about types when adding or comparing.','Use Number and String when an explicit conversion helps readability.',['Strings use quotes or backticks.','Numbers support arithmetic.','Template literals interpolate with ${...}.'],'Which syntax inserts a value into a template literal?',['${value}','%value%','<value>'],0],
      ['Arrays & objects','An array stores an ordered list of values. An object stores named properties, which makes related data easier to describe.','Array positions start at zero. Object properties can be read with dot or bracket notation.','Use methods such as map and forEach to work with array items.',['Arrays are ordered collections.','Object properties have keys.','Indexes begin at zero.'],'What is the index of the first array item?',['0','1','-1'],0],
      ['Making decisions','Conditional statements choose which code runs. An if block runs when its condition is true, while else provides an alternative.','Use comparison operators to create conditions and logical operators to combine them.','Keep conditions readable and cover the cases your program needs.',['if checks a condition.','else handles the alternative.','=== compares without type coercion.'],'Which operator compares both value and type?',['===','= only','=>'],0],
      ['Loops & repetition','Loops repeat work so you do not need to copy the same statements. A for loop is useful when you know how many steps you need.','A for...of loop is a clear way to visit each item in an iterable.','Make sure a loop progresses toward a stopping condition.',['Loops reduce repeated code.','for...of visits values.','A loop needs a way to finish.'],'Which loop reads each value from an array directly?',['for...of','if...else','try...catch'],0],
      ['Functions','A function groups reusable instructions. It may accept parameters and return a result to the code that called it.','Arrow functions provide a concise syntax for many callbacks.','Give functions one clear job and choose names that describe that job.',['Parameters are inputs.','return sends a value back.','Functions can be called more than once.'],'What does return do in a function?',['Sends a result back to its caller','Repeats the function forever','Creates an HTML element automatically'],0],
      ['The DOM','The Document Object Model represents the page as objects JavaScript can inspect and change. Use querySelector to find an element.','After selecting an element, update its text, attributes, or classes.','Change only the parts of the page that need to respond.',['The DOM models document elements.','querySelector uses CSS selectors.','textContent sets plain text.'],'What does querySelector return for a matching selector?',['The first matching element','Every element on the page','A CSS file'],0],
      ['Events & interactions','Events represent things that happen, such as clicks, input, and key presses. Add a listener to run a function when an event occurs.','The event object contains details about what happened.','Use event delegation when many similar controls share one parent.',['addEventListener registers a handler.','Handlers run when their event occurs.','Delegation uses bubbling.'],'Which method attaches an event handler?',['addEventListener','queryStyle','setInterval only'],0],
      ['Working with forms','Forms provide fields for user input. JavaScript can listen for submit, read FormData, and show helpful validation messages.','Prevent the default submit action when handling a form entirely in the page.','Always label fields and explain how to fix invalid input.',['Listen for submit on the form.','Use preventDefault when appropriate.','Validate input and give clear feedback.'],'Which event is best for handling form submission?',['submit','hover','resize'],0],
      ['Async basics','Some tasks take time, such as fetching data. Promises represent a result that may be available later, and async/await makes promise-based code easier to read.','Use try/catch around awaited work so errors can be handled.','A response often needs to be converted with a method such as json.',['await pauses within an async function.','Promises can resolve or reject.','Handle failures with try/catch.'],'What keyword lets a function use await?',['async','defer','yield only'],0],
      ['Build a tiny project','A small project combines variables, functions, events, and DOM updates into one useful experience. Plan the smallest version that can work.','Build one interaction at a time, then test each step.','Clear names and simple structure make the project easier to extend.',['Start with a tiny goal.','Connect controls to event handlers.','Test both expected and edge cases.'],'What is a helpful way to begin a small project?',['Define one simple outcome and build it in steps','Write all features at once','Skip testing until the end'],0]
    ]],
    ['vue','vue','Vue',[
      ['Welcome to Vue','Vue is a JavaScript framework for building reactive user interfaces. You describe what the page should show, and Vue updates it when data changes.','A Vue app is built from components and reactive state.','Vue uses a template syntax that adds helpful directives to familiar HTML.',['Vue builds interactive interfaces.','Components split UI into reusable pieces.','Reactive state updates the view.'],'What is a key idea in Vue?',['The view reacts to changes in state','Every page must be manually redrawn','Templates replace JavaScript entirely'],0],
      ['Your first component','A component is a reusable piece of interface. In a single-file component, template describes markup, script defines behavior, and style controls appearance.','A root component is mounted to an element in the page.','Keep component responsibilities focused and give each component a clear name.',['Components are reusable UI units.','SFC files commonly use template, script, style.','Mount connects the app to the page.'],'Which section contains a component’s markup?',['template','script only','style'],0],
      ['Template syntax','Vue templates look like HTML with directives for dynamic behavior. Double curly braces display text from component state.','The v-bind directive connects an attribute to an expression; its shorthand is a colon.','Use directives to express intent rather than manually editing the DOM.',['Interpolation displays text.','v-bind connects dynamic attributes.','Directives start with v-.'],'What does {{ message }} do in a Vue template?',['Displays the message value','Creates a CSS class named message','Calls a browser alert'],0],
      ['Reactive state','Reactive state is data Vue tracks. When that data changes, Vue updates the parts of the template that depend on it.','In Composition API, ref is commonly used for a reactive value.','In script code, read or update a ref through its value property.',['ref creates a reactive reference.','Templates unwrap refs for display.','Change state instead of editing the DOM.'],'How do you access a ref value inside script setup?',['value.value','value.textContent','value[0] always'],0],
      ['Event handling','Vue event directives respond to browser events. Use v-on or its @ shorthand to connect an event to a method or expression.','The handler can update reactive state, which updates the template.','Keep template event expressions short and move larger logic into functions.',['v-on:click and @click are equivalent.','Handlers can call component methods.','State changes drive the UI update.'],'What is the shorthand for v-on:click?',['@click','::click','#click'],0],
      ['Computed properties','A computed property derives a value from reactive state. Vue caches it until one of its dependencies changes.','Computed values are useful for formatted labels, filtered arrays, and totals.','Keep computed getters focused and avoid changing state inside them.',['Computed values are derived.','Dependencies determine when they refresh.','Use methods for work that should run each call.'],'When does Vue recalculate a computed value?',['When a dependency changes','On every page reload only','Only after a button is clicked'],0],
      ['Components & props','Props pass data from a parent component to a child. They make a component reusable with different content.','Declare the props a component expects and pass values with attributes.','Data generally flows down through props; children communicate upward with events.',['Props are inputs to a child.','Parents pass values to children.','Avoid mutating a prop directly.'],'Which direction does data flow through props?',['From parent to child','From child to parent automatically','Between unrelated pages only'],0],
      ['A mini Vue app','A small Vue app combines components, reactive state, events, and computed values. Start with one visible task and grow it in small steps.','Keep each component easy to understand and separate repeated UI into reusable pieces.','Test state changes and confirm the screen stays in sync with the data.',['Plan a focused first feature.','Use reactive state for changing data.','Split reusable interface into components.'],'What keeps a Vue view synchronized with changing state?',['Reactivity','Manual refresh only','A CSS animation'],0]
    ]]
  ];

  const examplesByPath = {
    html: [
      ['<!doctype html>\n<html lang="en">\n  <head><title>My page</title></head>\n  <body><h1>Hello, web!</h1></body>\n</html>', '<p>A browser reads <strong>HTML</strong> and builds a page.</p>'],
      ['<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <title>My first page</title>\n  </head>\n  <body><h1>It works!</h1></body>\n</html>', '<meta name="viewport" content="width=device-width, initial-scale=1">'],
      ['<h1>My garden</h1>\n<h2>Flowers</h2>\n<p>Sunflowers love a sunny spot.</p>', '<h2>Today I learned</h2>\n<p>Headings make a clear outline.</p>'],
      ['<a href="https://developer.mozilla.org/">Read the web guide</a>', '<a href="#contact">Jump to contact</a>\n<section id="contact"><h2>Contact</h2></section>'],
      ['<img src="sunflower.jpg" alt="A sunflower facing the sun">', '<img src="divider.svg" alt="">'],
      ['<ol>\n  <li>Open your editor</li>\n  <li>Write a little HTML</li>\n  <li>Refresh the page</li>\n</ol>', '<ul>\n  <li>Curiosity</li>\n  <li>Practice</li>\n</ul>'],
      ['<form>\n  <label for="name">Your name</label>\n  <input id="name" name="name" required>\n  <button type="submit">Say hello</button>\n</form>', '<label for="email">Email</label>\n<input id="email" type="email" name="email">'],
      ['<header><h1>My journal</h1></header>\n<nav aria-label="Main"><a href="#notes">Notes</a></nav>\n<main id="notes"><article><h2>First note</h2></article></main>\n<footer>Made with care</footer>', '<main><section aria-labelledby="about-title">\n  <h2 id="about-title">About this page</h2>\n  <p>A meaningful section.</p>\n</section></main>']
    ],
    css: [
      ['p { color: #4a4650; }\n.note { border: 1px solid #e8467c; }\n#welcome { font-weight: 700; }', '.card p { margin: 0; }\n.card a:hover { text-decoration: underline; }'],
      ['body {\n  color: #2d2a32;\n  background-color: #fff7fb;\n  font-family: Arial, sans-serif;\n}\np { font-size: 1rem; line-height: 1.7; }', 'h1 { color: rebeccapurple; }\nsmall { font-size: .875rem; }'],
      ['* { box-sizing: border-box; }\n.card {\n  width: 20rem;\n  padding: 1rem;\n  border: 2px solid plum;\n}', '.avatar {\n  width: 4rem;\n  aspect-ratio: 1;\n  border-radius: 50%;\n}'],
      ['.card {\n  margin: 1rem auto;\n  padding: 1.5rem;\n  border: 2px solid #e8467c;\n  border-radius: 1rem;\n}', '.stack > * + * { margin-top: 1rem; }'],
      ['.toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n}', '.button-row { display: flex; flex-wrap: wrap; gap: .75rem; }'],
      ['.gallery {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}', '.tile { grid-column: span 2; }'],
      ['.cards { display: grid; grid-template-columns: repeat(3, 1fr); }\n@media (max-width: 600px) {\n  .cards { grid-template-columns: 1fr; }\n}', 'img { max-width: 100%; height: auto; }'],
      ['.button { transition: transform .2s ease, opacity .2s ease; }\n.button:hover { transform: translateY(-2px); }', '@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after { scroll-behavior: auto; animation-duration: .01ms; }\n}'],
      [':focus-visible { outline: 3px solid #8b5cf6; outline-offset: 3px; }\ninput:checked + label { color: #c2185b; }', 'a:hover { color: #c2185b; }\nli:first-child { font-weight: 700; }'],
      [':root { --accent: #e8467c; --space: 1rem; }\n.page { max-width: 70rem; margin: auto; padding: var(--space); }\n.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: var(--space); }', '.card { background: white; border: 1px solid #f1d3e1; border-radius: 1rem; padding: 1rem; }\n.card h2 { color: var(--accent); }']
    ],
    javascript: [
      ["console.log('Hello, web!');", "document.body.dataset.ready = 'true';"],
      ["const learner = 'Mira';\nlet lessonsDone = 0;\nlessonsDone += 1;", "const isCurious = true;\nconsole.log(learner, isCurious);"],
      ["const name = 'Mira';\nconst greeting = `Hello, ${name}!`;\nconsole.log(greeting);", "const count = Number('3');\nconsole.log(count + 2);"],
      ["const colors = ['pink', 'lavender'];\nconsole.log(colors[0]);", "const learner = { name: 'Mira', level: 'beginner' };\nconsole.log(learner.name);"],
      ["const score = 8;\nif (score >= 5) {\n  console.log('Great progress!');\n} else {\n  console.log('Keep practicing');\n}", "const hasName = true;\nconsole.log(hasName ? 'Welcome' : 'Add your name');"],
      ["const topics = ['HTML', 'CSS', 'JavaScript'];\nfor (const topic of topics) {\n  console.log(topic);\n}", "for (let step = 1; step <= 3; step += 1) {\n  console.log(`Step ${step}`);\n}"],
      ["function greet(name) {\n  return `Hello, ${name}!`;\n}\nconsole.log(greet('Mira'));", "const double = (number) => number * 2;\nconsole.log(double(4));"],
      ["const heading = document.querySelector('h1');\nif (heading) heading.textContent = 'A new title';", "document.querySelector('.card')?.classList.add('is-ready');"],
      ["document.querySelector('#hello').addEventListener('click', () => {\n  console.log('Hello!');\n});", "document.querySelector('.list').addEventListener('click', (event) => {\n  if (event.target.matches('button')) event.target.remove();\n});"],
      ["const form = document.querySelector('form');\nform.addEventListener('submit', (event) => {\n  event.preventDefault();\n  console.log(new FormData(form).get('name'));\n});", "const email = document.querySelector('#email');\nconsole.log(email.checkValidity());"],
      ["async function loadNote() {\n  try {\n    const response = await Promise.resolve({ text: 'A tiny async note' });\n    console.log(response.text);\n  } catch (error) {\n    console.error('Could not load note', error);\n  }\n}\nloadNote();", "Promise.resolve('Ready').then((message) => console.log(message));"],
      ["let count = 0;\nconst button = document.querySelector('#add');\nbutton.addEventListener('click', () => {\n  count += 1;\n  document.querySelector('#count').textContent = count;\n});", "const tasks = ['Plan', 'Build', 'Test'];\nconsole.log(tasks.map((task) => `✓ ${task}`));"]
    ],
    vue: [
      ['<template>\n  <h1>Hello, Vue!</h1>\n  <p>Vue keeps the view in sync with your data.</p>\n</template>', '<script setup>\nconst message = "My first Vue idea"\n</script>\n\n<template><p>{{ message }}</p></template>'],
      ['<template>\n  <WelcomeCard />\n</template>\n\n<script setup>\nimport WelcomeCard from "./WelcomeCard.vue"\n</script>', '<template>\n  <article class="card"><slot /></article>\n</template>'],
      ['<template>\n  <h1>{{ title }}</h1>\n  <a :href="profileUrl">Visit profile</a>\n</template>', '<template>\n  <p v-if="isReady">Ready to learn!</p>\n  <p v-else>Getting ready...</p>\n</template>'],
      ['<script setup>\nimport { ref } from "vue"\nconst count = ref(0)\n</script>\n\n<template><button @click="count++">{{ count }}</button></template>', '<script setup>\nimport { ref } from "vue"\nconst message = ref("Hello")\n</script>'],
      ['<script setup>\nimport { ref } from "vue"\nconst count = ref(0)\n</script>\n\n<template><button @click="count++">Add one: {{ count }}</button></template>', '<template><button @click="sayHello">Say hello</button></template>\n<script setup>\nfunction sayHello() { alert("Hello!") }\n</script>'],
      ['<script setup>\nimport { ref, computed } from "vue"\nconst firstName = ref("Mira")\nconst greeting = computed(() => `Hello, ${firstName.value}!`)\n</script>\n\n<template><p>{{ greeting }}</p></template>', '<script setup>\nimport { computed, ref } from "vue"\nconst prices = ref([4, 6, 8])\nconst total = computed(() => prices.value.reduce((sum, price) => sum + price, 0))\n</script>'],
      ['<script setup>\ndefineProps({ title: String })\n</script>\n\n<template><article><h2>{{ title }}</h2></article></template>', '<script setup>\nconst emit = defineEmits(["select"])\n</script>\n\n<template><button @click="emit(\'select\')">Choose</button></template>'],
      ['<script setup>\nimport { computed, ref } from "vue"\nconst tasks = ref([])\nconst remaining = computed(() => tasks.value.filter(task => !task.done).length)\n</script>\n\n<template><p>{{ remaining }} tasks left</p></template>', '<template>\n  <form @submit.prevent="addTask">\n    <input v-model="draft" aria-label="New task">\n    <button>Add task</button>\n  </form>\n</template>']
    ]
  };

  const lessons = [];
  const arabicContent = window.CODING_LESSONS_AR || [];
  const lessonLevels = {
    html: ['Beginner','Beginner','Beginner','Beginner','Beginner','Beginner','Intermediate','Intermediate'],
    css: ['Beginner','Beginner','Beginner','Beginner','Intermediate','Intermediate','Intermediate','Intermediate','Intermediate','Advanced'],
    javascript: ['Beginner','Beginner','Beginner','Intermediate','Intermediate','Intermediate','Intermediate','Intermediate','Intermediate','Intermediate','Advanced','Advanced'],
    vue: ['Intermediate','Intermediate','Intermediate','Intermediate','Intermediate','Intermediate','Advanced','Advanced']
  };
  const annotateArabicTerms = (paragraphs) => {
    const terms = [
      [/\bHTML\b/,'HTML (لغة ترميز النص التشعبي)'],[/\bCSS\b/,'CSS (أوراق الأنماط المتتالية)'],[/\bJavaScript\b/,'JavaScript (لغة جافاسكريبت)'],[/\bVue\b/,'Vue (إطار عمل)'],
      [/الوسوم/,'الوسوم (Tags)'],[/الوسم/,'الوسم (Tag)'],[/العناصر/,'العناصر (Elements)'],[/العنصر/,'العنصر (Element)'],[/الخاصية/,'الخاصية (Attribute)'],[/الخصائص/,'الخصائص (Attributes)'],
      [/المحدّدات/,'المحدّدات (Selectors)'],[/المحدّد/,'المحدّد (Selector)'],[/الحدث/,'الحدث (Event)'],[/الحالة التفاعلية/,'الحالة التفاعلية (Reactive state)'],[/المكوّنات/,'المكوّنات (Components)'],[/المكوّن/,'المكوّن (Component)'],
      [/القالب/,'القالب (Template)'],[/الخاصية المحسوبة/,'الخاصية المحسوبة (Computed property)'],[/القوائم/,'القوائم (Lists)'],[/النماذج/,'النماذج (Forms)'],[/الانتقالات/,'الانتقالات (Transitions)'],[/الحلقات/,'الحلقات (Loops)'],[/الدالة/,'الدالة (Function)'],[/المصفوفة/,'المصفوفة (Array)'],[/الكائن/,'الكائن (Object)']
    ];
    const joined = paragraphs.join('\n');
    const used = new Set();
    return terms.reduce((text, [pattern, replacement]) => text.replace(pattern, (match, offset, wholeText) => {
      if (wholeText.slice(offset + match.length).startsWith(' (')) return match;
      if (used.has(replacement)) return match;
      used.add(replacement);
      return replacement;
    }), joined).split('\n');
  };
  paths.forEach(([path,pathSlug,pathName,items]) => items.forEach((item,index) => {
    const [title,idea,practice,tryIt,points,question,options,correctIndex] = item;
    const id = `${pathSlug}-${index + 1}`;
    const language = path === 'html' ? 'HTML' : path === 'css' ? 'CSS' : path === 'javascript' ? 'JavaScript' : 'Vue';
    const arabic = arabicContent[lessons.length] || [];
    const explanationAr = annotateArabicTerms(arabic.slice(1,4));
    const examples = examplesByPath[path][index].map((code, exampleIndex) => ({ language, code, commentAr: `يوضح هذا المثال فكرة «${arabic[0] || title}» بطريقة عملية.` }));
    const primaryExample = examplesByPath[path][index][0];
    const htmlPieceCode = (() => {
      if (path !== 'html') return null;
      const bodyMatch = primaryExample.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
      if (bodyMatch) {
        const body = bodyMatch[1].trim();
        return body.replace(/<h1>[^<]*<\/h1>/i, '<h1>My Garden</h1>');
      }
      return primaryExample;
    })();
    const editorPieces = {
      html: path === 'html' ? { code: htmlPieceCode, anchor: 'main' } : null,
      css: path === 'css' ? { code: primaryExample, anchor: 'end' } : null,
      js: path === 'javascript' ? { code: primaryExample, anchor: 'end' } : null,
      vue: path === 'vue' ? { code: primaryExample, anchor: 'main' } : null
    };
    const level = lessonLevels[path][index];
    const estimatedTime = level === 'Beginner'
      ? (index % 4 === 3 ? '15 min' : '10 min')
      : level === 'Intermediate'
        ? (index % 3 === 0 ? '20 min' : '15 min')
        : (index === items.length - 1 ? '25 min' : '20 min');
    lessons.push({
      id,
      path,
      pathSlug,
      pathName,
      title,
      titleAr: arabic[0] || title,
      level,
      estimatedTime,
      explanation: [idea,practice,`In this lesson, focus on one small idea: ${title.toLowerCase()}. Read the example, notice what each part contributes, and change one detail to see what happens.`,tryIt],
      explanationAr,
      examples,
      editorPieces,
      keyPoints: points,
      keyPointsAr: arabic[4] || points,
      quiz: [
        { question, options, correctIndex, feedback: `Exactly! ${points[0]}`, questionAr: arabic[5], optionsAr: arabic[6], feedbackAr: arabic[7]?.[0] },
        { question: `Which is a helpful habit when learning ${title.toLowerCase()}?`, options: ['Make a small change and observe the result','Copy code without reading it','Ignore errors and move on'], correctIndex: 0, feedback: 'That is a great learning habit: experiment in small steps and notice what changes.', questionAr: `ما العادة المفيدة عند تعلّم ${arabic[0] || title}؟`, optionsAr: ['إجراء تغيير صغير وملاحظة النتيجة','نسخ الكود دون قراءته','تجاهل الأخطاء والمتابعة'], feedbackAr: arabic[7]?.[1] }
      ]
    });
  }));
  window.CODING_LESSONS = lessons;
})();
