# Change log

## 10.1.116

### New features

#### WorkSuite Office Pro

* WorkSuite Office can check licences with the new WorkSuite License
  Manager at license.worksuitecloud.com instead of the Download Center.
  Builds keep using the Download Center until WorkSuite switches licensing
  over; a build setting chooses the server.
* The License Manager's licence key (ws-lic-1) is built into the app, so
  licences it signs verify offline without a build setting. Office uses
  the same key as the other WorkSuite apps.

### Fixes

#### WorkSuite Office Pro

* When the licence server is busy or being moved, activating a key says
  "try again in a few minutes" instead of calling the key invalid. Pro
  already activated keeps working within its 30-day offline grace.

## 10.1.115

### Fixes

#### WorkSuite Office Pro

* The WorkSuite licence key is built into the app from the build settings,
  so activation works in release builds without extra setup. A build with a
  malformed key stops instead of shipping an app that turns down every
  licence.

## 10.1.114

### New features

#### WorkSuite Office Pro

* An activation wizard in Settings › WorkSuite Office Pro: Welcome, Your
  key, Activating, Done. Type the WSO-XXXXX-XXXXX-XXXXX-XXXXX key from your
  purchase; WorkSuite Office checks it with WorkSuite, starting its AI
  service by itself, and shows what Pro now unlocks. When a key cannot be
  activated it says why: not a WorkSuite key, unknown, in use on all its
  computers, cancelled, expired, or no internet.
* Licences come from the WorkSuite licence server at
  download.worksuitecloud.com, which issues the keys, counts the computers
  each covers and lets you free one in your WorkSuite account. A pasted
  .wslicense file still works.

## 10.1.113

### New features

#### Project and Diagram

* Sinhala Tools, as in the document editors: Singlish typing (ammaa becomes
  අම්මා as each word ends) in shape text, labels and task names; converting
  text typed in a legacy Sinhala font (FM Abhaya, DL Manel, Kaputa, Lastech,
  Kandy) to Unicode in the selected shapes or tasks; and fixing badly formed
  Sinhala.

## 10.1.112

### New features

#### Project and Diagram

* They look like the document, spreadsheet and presentation editors: the
  same colours in light, dark and contrast dark, following the theme chosen
  in WorkSuite Office; a tab bar of words with the open tab underlined; the
  toolbar in a rounded panel, small buttons as icons with their names on
  hover; a header with quick save, print, undo and redo and the file name;
  side panels with bold headings and, in Diagram, a strip of icons
  for the settings sections; dialogs, fields and buttons as the editors draw
  them; and the zoom in the status bar.
* The editors' own toolbar icons, and at the end of the tabs an Editing /
  Viewing switch, a button to open a file, search (shapes or tasks), and
  your initials.

## 10.1.111

### New features

#### Project

* Linked subprojects: a plan brought in with Insert › Project is now a
  subproject linked to its file, marked ⧉. Task › Refresh subproject brings
  in a newer copy of the file, keeping the links to the subproject's
  summary; Save subproject writes its tasks out as a .wsproj to replace the
  file; Unlink subproject keeps the tasks and forgets the file. In Project
  XML a subproject is Microsoft Project's subproject, by its file name.

## 10.1.110

### New features

#### Diagram

* My shapes: Insert › Add to My shapes keeps copies of the selected shapes,
  with their look, text and shape data, in a panel at the top of the shape
  libraries, saved with the diagram. Click one or drag it onto the page for
  a copy; right-click one to remove it.
* Visio stencils: Insert › Open stencil puts the shapes of a Visio stencil
  (.vssx) in My shapes, and File › Stencil (VSSX) saves My shapes as a
  stencil for Visio or another diagram.

## 10.1.109

### New features

#### Diagram

* Visio templates and macro drawings: File › Open takes a Visio template
  (.vstx), which opens as a new drawing, and a macro-enabled drawing (.vsdm),
  whose drawing opens and whose macros are left out, as the message says.
  File › Visio template (VSTX) saves the diagram as a template Visio starts
  new drawings from.

## 10.1.108

### New features

#### Documents, spreadsheets and presentations

* Insert › Diagram: a Diagram button on the Insert tab of the three editors
  opens the Diagram editor, and Insert puts the drawing in the file.
  Double-clicking it later opens it to change, as before.

### Fixes

#### Builds

* The builds check that the Diagram plugin is in the editors, and a change
  to the plugin starts them.

## 10.1.107

### New features

#### Project

* Split tasks travel through Project XML: saving writes each split task's
  work day by day, with none on the paused days, as Microsoft Project does,
  and opening a file reads its splits back. A split task nobody is assigned
  to keeps its split too.

## 10.1.106

### New features

#### Diagram

* Two more templates in File › From Template: piping and instrumentation
  (P&ID), with a tank, pump, control valve, heat exchanger and a flow loop on
  dashed signal lines, and a site plan drawn to a 1:500 scale.
* New shape libraries: Process (P&ID), with a tank, pump, valve, control
  valve, instrument and heat exchanger, and Site plan, with a building, tree,
  parking bays and road.
* Connectors draw their own line width and can be dashed, on the page and in
  .vsdx both ways.

## 10.1.105

### New features

#### Diagram

* Data graphic icons and bars go to Visio: saving as .vsdx draws each shape's
  icon in its top corner and its data bar along its foot, as shapes of their
  own, beside the colour it already kept. Shapes without a border keep that
  in .vsdx both ways.

## 10.1.104

### New features

#### Diagram

* Comments go to Visio and come back: saving as .vsdx writes each comment on
  its shape or page, with its author, time and whether it is resolved, and
  replies follow in its text. Opening a .vsdx brings its comments in.

## 10.1.103

### New features

#### Diagram

* Five more templates in File › From Template: a brainstorm (a question and
  sticky notes by theme), cloud architecture, an equipment rack, an office
  floor plan drawn to a 1:100 scale with a dimension line, and a value stream
  map with cycle times, inventory and lead time.

## 10.1.102

### New features

#### Diagram

* Lists: Insert › List makes a titled column that keeps its shapes in order,
  one under another, lined up on the left, and fits round them. The selected
  shapes go in, in the order they stand. Drag a shape onto a list and it takes
  its place; drag it out and the rest close up; drag the list and its shapes
  come along.

## 10.1.101

### Fixes

#### Diagram

* Visio export keeps a page's background colour and its border and title
  (frame or band), as shapes behind the drawing.

## 10.1.100

### New features

#### Project

* Custom report layouts: View › Custom Report designs your own reports:
  their columns in the order you want (custom fields too), which tasks
  (incomplete, late, critical and so on), grouped by phase, person, status,
  priority or critical, or sorted by any column. Reports are saved with the
  project, and save as CSV or Excel or print.

## 10.1.99

### New features

#### Diagram

* Shape reports: Review › Shape Report lists the shapes that have data, on
  this page or all pages, one row each with a column per data name, formulas
  worked out and totals for number columns. Save it as CSV or Excel.

## 10.1.98

### New features

#### Diagram

* Templates: File › From Template adds a ready-made page to change: a basic
  flowchart, a cross-functional flowchart, a BPMN process, an org chart, a
  project timeline, a UML use case diagram, a UML class diagram, a database
  (ERD) diagram, a network diagram or a mind map. The flowchart and BPMN
  templates pass Check Diagram as they come.
* UML classes and database tables show their name in the top band and their
  fields listed below it.

## 10.1.97

### New features

#### Diagram

* Smart shapes: a shape data value that starts with = is a formula, in the
  same language as Project's custom fields, such as =[Qty] * [Price] or
  =IIf([Total] > 5000, "Approve", "OK"). It reads the shape's other data,
  and Width, Height (in real units on a scaled drawing), Text and Page. The
  panel shows each result; a formula that refers to itself shows #CYCLE.
* Text fields: shape text can show its data, such as {Name} or {Total}, and
  follows the data as it changes. Data graphics, tooltips and Visio export
  use the worked out values.

## 10.1.96

### Fixes

#### Diagram

* Visio export keeps data graphic colours: a shape coloured by its data (red
  for late, green for on track, and so on) has that colour in the Visio
  file too, as it does on the page. Icons and data bars are not exported yet.

## 10.1.95

### New features

#### Diagram

* Comments and review: Review › New Comment comments on the selected shape,
  or on the page. Comments are threads: reply, resolve, reopen or delete them
  in the Comments list beside the page, with who wrote each one and when.
  Shapes with open comments show a badge with the count; click it to see
  them. A comment on a shape that is removed stays, on the page. Your name is
  asked once. Comments are saved with the diagram, not printed or exported.

## 10.1.94

### New features

#### Diagram

* Drawing scale: Design › Drawing Scale says what a length on the page
  stands for, from common metric and architectural scales (1:50, 1:100,
  1/4 in = 1 ft and so on) or your own. The status bar shows the scale, and
  the panel shows and sets a shape's real width and height.
* Dimension lines: the Floor plan library's Dimension line is labelled with
  its measured length in real units, and the label follows as it is resized
  or the scale changes. Typing text replaces the label.
* Tiled print: File › Print asks for the paper (A4, A3, Letter or Legal) and
  prints the page fitted on one sheet, or at actual size across as many
  sheets as it needs. Each sheet is labelled with its row and column, and the
  paper is turned whichever way takes fewer sheets.

## 10.1.93

### New features

#### Diagram

* Diagram validation: Review › Check Diagram checks the page against the
  flowchart or BPMN rules, chosen from the shapes on it, and lists the issues
  beside the page with the shapes marked. A flowchart needs a Start / end
  shape; decisions need two or more labelled ways out; every step needs
  something after it, and no shape or line may be left on its own. A BPMN
  process needs start and end events used the right way round, tasks with a
  flow in and out, and gateways that split or join. The list keeps up as you
  edit; click an issue to select its shape, or ignore it (the page remembers).

## 10.1.92

### Fixes

#### Diagram

* The Container shape in the Cloud architecture library was drawn as a
  titled container box since 10.1.89. It is a shape of its own again, and
  diagrams saved since then are put right when they open.

## 10.1.91

### New features

#### Diagram

* Themes: Design › Theme colours the shapes and lines of a page, or of every
  page, with one of six themes (Office, Ocean, Forest, Sunset, Berry, Slate)
  in one of three variants: light (pale shapes, coloured outlines), bold
  (coloured shapes, white text) or outline (white shapes). Each kind of shape
  takes its own colour: processes, decisions, starts and ends, and data.
  Shapes given their own colours keep them, and so do lanes, containers,
  callouts and floor plans. Text always has at least 4.5:1 contrast.
* Backgrounds and borders: Design › Background & Border gives a page a
  background colour and a border with its title, either a frame with a title
  box in the corner or a band across the top.
* Themes, backgrounds and borders show in SVG, PNG and print; theme colours
  also go to Visio files.

## 10.1.90

### New features

#### Diagram

* Auto Align & Space, on Home and Arrange: straightens the lines between
  connected shapes and evens out the gaps along them, for the selected shapes
  or the whole page. A shape roughly in line with the one before it is lined
  up with it and moved 40 points from it, taking the shapes after it along.
  Diagonal lines are left as they are.
* Align right, middle and bottom, and Distribute down, join align left,
  centre and top and Distribute across.
* Re-layout of a page with swimlanes keeps every shape in its lane: the flow
  runs along the lanes, shapes in the same lane and step share it evenly, and
  the lanes grow to hold the flow.

### Fixes

#### Diagram

* Top to Bottom and Left to Right no longer move lanes, containers and
  callouts as if they were flowchart shapes. Containers are fitted round their
  shapes again afterwards, and callouts stay beside their shape.

## 10.1.89

### New features

#### Diagram

* Containers: Insert › Container draws a titled box around the selected
  shapes, behind them. A shape belongs to the container its centre is in, and
  dragging a container takes its shapes along, nested containers included.
* Callouts: Insert › Callout adds a note beside the selected shape with a
  leader line to it; the line follows the shape when either moves. If the
  shape is removed, the callout stays as a plain note.
* Containers and callouts export to Visio, SVG and PNG.

## 10.1.88

### New features

#### Diagram

* Hyperlinks: a shape's Link, in the panel, goes to another page of the
  diagram (typed by its name) or to a web or email address. Ctrl+click follows
  it, as does a plain click when the diagram is read only; a page opens in
  place, an address in a new tab. Only web and email addresses are allowed.
  Linked shapes show a link mark. Links to a page that is removed go with it.
  Hyperlinks go to and come from Visio files.

## 10.1.87

### New features

#### Diagram

* Link data: Insert › Link Data reads a CSV file or the first sheet of an Excel
  workbook and matches its rows to the page's shapes by a key column, through
  the shapes' data or else their text; each row's columns become that shape's
  data, numbers and yes/no kept as such. Rows with no shape can be added as
  new shapes. Refresh data applies a newer copy of the file the same way, and
  the status bar says how many shapes changed. With Data Graphics the shapes
  then show the data.

## 10.1.86

### New features

#### Diagram

* Line jumps: where two straight or elbow connectors cross, the one drawn
  later hops over the other with a small arc, so each line can be followed.
  There is no hop at a bend or an end of either line. View › Line jumps turns
  them off for the page (and Undo turns them back on); SVG and PNG exports
  draw them too.

## 10.1.85

### New features

#### Diagram

* Data graphics: Insert › Data Graphics shows a page's shapes by their shape
  data. Rules in the words of Project's indicators, such as red if = "Late";
  green, colour the shapes by one field, put a matching icon in their corner,
  or both; a data bar under each shape shows a number field against a full
  value. Shapes without the field keep their look. Remove graphics takes them
  off. They are saved with the page and drawn in SVG and PNG exports.

## 10.1.84

### New features

#### Diagram

* Shape data: any shape can carry named values, such as Owner, Cost or Due
  date, added and edited under Shape data in the panel; a value that reads as a
  number or yes/no is kept as one. Show on the shape lists them under it, and
  hovering a shape shows them. Shape data goes to and comes from Visio files
  as the shape's Property rows, including values a shape inherits from its
  master, so opening a Visio drawing no longer leaves shape data out.

## 10.1.83

### New features

#### Diagram

* Swimlanes: Insert › Swimlanes draws a cross-functional flowchart's lanes,
  one per team or role, across the page or down it, each with its title in a
  header band, behind the other shapes. A shape belongs to the lane its centre
  is in, so dragging a lane takes its shapes with it. Add lane puts another
  lane at the end of the set. Lanes export to Visio, SVG and PNG with their
  headers.

## 10.1.82

### New features

#### Project

* Print to scale: File › Print / PDF opens a Print dialog: A4 landscape or
  portrait; the chart fitted to one or more pages wide, or printed at a scale
  across as many pages as it needs, each page taking up where the last one
  stopped; and an optional date range to print part of the timeline. The task
  list prints first, then the chart.

## 10.1.81

### New features

#### Project

* Insert project: Task › Project brings another plan, a .wsproj or Project XML
  file, into this one as a summary task named after it, with its tasks one
  level under it and its links. Its Resource Sheet rows and custom fields that
  this plan does not have are added (fields are matched by name and type);
  its baselines, interim plans, budget and status date stay behind. One undo
  takes it out again.

## 10.1.80

### Fixes

#### Project

* Interim plans and task calendars now go to and come from Project XML.
  Interim 1 to 10 are written as Microsoft Project's Start1–Finish1 to
  Start10–Finish10 fields and read back from them. A task on the Every day or
  Mon–Sat calendar is written with that calendar as a base calendar beside the
  Standard one, and a task on such a calendar in a Microsoft Project file is
  read onto it; any other task calendar is read as the project calendar, and
  the import says so.

## 10.1.79

### New features

#### Project

* Burndown report: View › Burndown charts the hours of work left at the end of
  each week if the plan runs as scheduled, the same for the baseline or interim
  plan chosen in Compare with, and the work actually left at the status date by
  percent complete. Hovering a week shows its figures, and the chart can be
  shown as a table.

## 10.1.78

### New features

#### Project

* Interim plans: Project › Interim Plan saves each task's start and finish as
  they are now, as Interim 1 to 10, lighter than a baseline. Compare with lists
  them beside the baselines, so the Tracking Gantt, the variance in the status
  bar and the Project Overview can measure the dates against one; earned value
  still needs a baseline, as interim plans keep no costs. Clear baseline
  removes interim plans too.

## 10.1.77

### New features

#### Project

* Custom field formulas: a custom field can be worked out from a formula
  instead of typed, reading the task's fields and other custom fields by name
  in brackets, with arithmetic, text, comparisons, And, Or, Not and functions
  such as IIf, Round, Min, Max, Left, Right and Days. Formulas are parsed, not
  run as code; one that cannot be worked out shows an error in its cell. They
  go to and come from Project XML with their values.
* Graphical indicators: a custom field can show an icon instead of its value,
  by rules such as "red if > 5; yellow if > 0; green".
* Project › Edit field changes a field's name, formula or indicators.

## 10.1.76

### New features

#### Project

* Team Planner: View › Team Planner shows a row for each person with their
  tasks across the dates (tasks that overlap stack), and a row for tasks no one
  is on. Days a person has more work than their availability are shaded red.
  Dragging a task onto another person hands it over, keeping its share of
  time; dragging it onto Unassigned takes the person off it.

## 10.1.75

### New features

#### Project

* Tracking Gantt: View › Tracking Gantt draws each task's bar over its bar in
  the baseline chosen in Compare with, labels it with its percent complete and
  how many days late or early it will finish, and colours a bar that finishes
  later than in the baseline amber. Summaries show their percent complete.

## 10.1.74

### New features

#### Project

* Budget: Project › Budget sets an amount for the whole project. The status
  bar shows the cost against it and how far over it is, and the Project
  Overview's cost tile measures against it as well as the baseline.
* Cost accrual: the Resource Sheet's Accrue column says when a resource's cost
  counts as spent: at the task's start, as its work is done (prorated, the
  default) or at its end. Earned value's actual cost and planned value follow
  it, and tasks' fixed costs accrue by their own setting. Both go to and come
  from Project XML.

## 10.1.73

### New features

#### Project

* Resource availability: the Resource Sheet's Max units column says how much
  of their time each work resource has: 100% one person full time, 50% half
  time, 300% a crew of three. Over-allocation warnings, the Workload and
  Resource Usage views and resource levelling all measure against it, and it
  goes to and comes from Project XML.

## 10.1.72

### New features

#### Project

* Task calendars: Task › Calendar sets the days a task works, apart from the
  project calendar: Every day (such as concrete curing or a machine left
  running) or Mon–Sat (the project's days and Saturdays). The task's finish,
  the tasks linked after it, the project finish, workload and usage all count
  its own days, and the Duration cell marks it.

## 10.1.71

### New features

#### Project

* Split tasks: Task › Split task pauses a task's work for some working days
  after a number of days of work, and Join split takes the pauses out. The
  duration stays the work; the pauses move the finish out, and the scheduler,
  successors, workload and usage views all treat the pauses as free time. The
  Gantt bar shows the pieces joined by a dotted line, and the Duration cell
  marks a split task.

## 10.1.70

### New features

#### Project

* Multiple baselines: Project › Set Baseline asks which baseline to save,
  Baseline or Baseline 1 to 10 (each showing the day it was saved), and
  Compare with picks the one the grey bars, the variance in the status bar,
  earned value and the Project Overview measure against. Clear baseline
  removes one.

## 10.1.69

### New features

#### Project

* Material and cost resources: on the Resource Sheet each resource is Work,
  Material or Cost. On a task's Owner, materials and cost resources take an
  amount in brackets, such as Cement [20] or Permit fee [15000]. A material
  costs its quantity × its rate per unit (with its unit, such as bags) plus its
  cost per use; a cost resource costs the amount typed on the task. Neither
  adds hours, workload or over-allocation. Both go to and come from Project
  XML as Microsoft Project's material and cost resources.

## 10.1.68

### New features

#### Project

* Progress line: Project › Progress line draws a red line down the Gantt chart
  from the status date, bending out to the end of each started or overdue
  task's done part: a peak to the left of the status date is a task behind,
  to the right a task ahead. Done tasks, tasks not due yet and summaries keep
  the line straight.

## 10.1.67

### New features

#### Project

* Custom fields in Project XML: custom fields are written as Microsoft
  Project's Text, Number, Date and Flag fields (Text1, Text2, … in order),
  named by their alias, with each task's values; reading a Project XML file
  brings its Text, Number, Date and Flag fields in as custom fields.

## 10.1.66

### New features

#### Project

* Project Overview report: View › Project Overview shows the plan's headline
  figures (percent complete, finish date against the baseline, cost against
  the baseline cost, and tasks not started, in progress and done), the
  milestones ahead of the status date, the tasks running late or past their
  deadline, and each person's hours and cost. Clicking a row selects its task.

## 10.1.65

### New features

#### Project

* Custom fields: Project › Custom Field adds a column of your own, of text,
  number, date or yes/no, for every task. Values are typed in the grid and
  checked by type, saved in the .wsproj file and exported to CSV and Excel.
  Remove field takes the column and its values away; Undo brings them back.

## 10.1.64

### New features

#### Project

* Groups: View › Group by puts the tasks under headings by phase, person,
  status, priority or critical path, each heading with its number of tasks,
  dates and progress and a summary bar on the chart. A task with two people is
  under both; headings collapse; groups work together with filters.

## 10.1.63

### New features

#### Project

* Timeline: View › Timeline shows the whole plan at a glance, its top-level
  tasks as bars across the months (stacked where they overlap, with a progress
  line) and its milestones as diamonds with their dates, plus the status date.
  Clicking a bar or a diamond selects the task.

## 10.1.62

### New features

#### Project

* Filters: View › Filter shows only incomplete, completed, critical, late or
  active tasks, milestones, tasks past their deadline, or the tasks one person
  is assigned to. The summaries above each task stay, so the outline still
  reads; Clear filter shows every task again.

## 10.1.61

### New features

#### Project

* Task Usage and Resource Usage: two new views under View show each task's
  work in hours per week, spread over its working days and shared by its
  people's units. Task Usage lists each task with its people beneath it;
  Resource Usage lists each person with their tasks beneath them, and weeks in
  which a person has more than a day's work on any day are shown in red.

## 10.1.60

### New features

#### Project

* Network Diagram: View › Network Diagram draws a box for each task, with its
  dates, duration, ID and people, in columns by the chain of links before it,
  and the links as arrows. Tasks on the critical path and the links between
  them are outlined in red; clicking a box selects the task.

## 10.1.59

### New features

#### Project

* Task Board: View › Task Board shows the tasks as cards in Not started, In
  progress and Done, with their phase, dates, people and progress, and late
  tasks marked. Dragging a card to another column sets its progress.
* Calendar: View › Calendar shows a month at a time, Monday first, with the
  tasks that run on each working day; milestones show on their day. Clicking a
  card or a task in either view selects it in the grid.

## 10.1.58

### New features

#### Project

* Recurring tasks: Task › Recurring adds a task that repeats daily, weekly
  on chosen weekdays, or monthly, every so many days, weeks or months, a
  number of times or until a date. It becomes a summary with one task for each
  time, marked ↻ with its pattern; times on a weekend or holiday move to the
  next working day.

## 10.1.57

### New features

#### Project

* Resource levelling: Resource › Level All removes over-allocations by
  delaying tasks, never by changing their work or people. The task with the
  lowest priority waits (a new Priority column, 0 to 1000, 500 by default);
  tasks that are not part of a clash stay where they are, and a task that must
  start on a date is never moved. The Priority column shows how long levelling
  delayed a task. Clear Levelling takes the delays out again.
* Priority and levelling delay are saved in Project XML.

## 10.1.56

### New features

#### Project

* Earned value: Project › Earned Value measures each task at the status
  date against the baseline: budget, planned value, earned value, actual cost,
  the schedule and cost variances, the schedule and cost performance indexes
  (SPI, CPI) and the estimate at completion, with project totals. The status
  bar shows the project's SPI and CPI.
* A baseline now keeps each task's cost and work. Set the baseline again on
  plans that had a baseline before this version, to measure earned value.

## 10.1.55

### New features

#### Project

* Costs: the Resource Sheet (Resource › Resource Sheet, or View) lists
  everyone on the plan with a rate per hour and a cost per use to type in,
  and their work and cost. Tasks get a Cost column (each person's hours at
  their rate, plus cost per use, plus the task's fixed cost) and an editable
  Fixed cost column; summaries add up their tasks, and the status bar shows
  the project's cost.
* Rates, costs per use and fixed costs are saved in Project XML.

## 10.1.54

### New features

#### Project

* Work and task types: a Work column shows each task's person-hours (duration
  × the people's shares × 8 hours) and can be typed in. The task type (Task ›
  Type) says what gives way when duration, work or people change: fixed units
  (the default), fixed work or fixed duration. Effort driven tasks get shorter
  when people are added, sharing the same work.
* Task type, effort driven and work are saved in Project XML.

### Fixes

#### Project

* Project XML from WorkSuite Project marked every task as fixed duration; it
  now writes each task's own type (fixed units unless changed).

## 10.1.53

### New features

#### Project

* WBS codes: a WBS column numbers the plan by its outline (1, 1.1, 1.2, 2…),
  and the codes go into XLSX and CSV exports.
* Deadlines: a Deadline column sets the date a task should finish by. It does
  not move the task; a task that finishes later shows its deadline in red, gets
  a red marker in the Gantt chart, is named by Schedule now and is counted in
  the status bar.
* Inactive tasks: Task › Inactivate keeps a task in the plan but leaves it out
  of scheduling, its links, summary dates, the workload and progress tracking;
  it is greyed out and struck through. Inactivate again brings it back.
* Deadlines and inactive tasks are saved in Project XML (Deadline, Active).

## 10.1.52

### New features

#### Start page

* WorkSuite Office diagrams (.wsdiagram) in WorkSuite Drive are listed with
  the other documents, and Open takes them to WorkSuite's Diagram app on the
  web, where they can be shared and edited together and stay one Drive file.
  This needs the WorkSuite server's Diagram 1.4.0.

## 10.1.51

### New features

#### Project and Diagram

* A ribbon with icons, as in the other WorkSuite editors: large buttons for
  the main commands, small ones stacked beside them, and a name under each
  group. WorkSuite Project's tabs are now File, Task, Resource, Project and
  View; WorkSuite Diagram's are File, Home, Insert, Arrange and View.
* WorkSuite Project switches between the Gantt chart and the workload view
  with buttons on the Task, Resource and View tabs.

## 10.1.50

### New features

#### Project and Diagram

* Draft with AI: describe a project, a process or a team, and the local AI
  writes a first draft (a plan outline, or a table for a flowchart or org
  chart). The draft opens in the outline or table window to check and change
  before it becomes a plan or a diagram. It runs on this computer; nothing is
  sent anywhere.

#### Local AI service

* POST /v1/apps/draft writes WorkSuite Project outlines and WorkSuite Diagram
  tables from a description, cleaned of markdown and chatter; capability
  apps.draft.

### Fixes

#### Diagram

* Auto-layout: a line that skips a step now goes round the side instead of
  through the shapes in between, with room on the page for its label.

## 10.1.49

### New features

#### Project

* File › From outline… makes a plan from text: one task per line, indented
  under its summary, with an optional duration, "milestone" and people at the
  end of a line. Tasks follow one another and the plan is scheduled on the
  working calendar.

#### Diagram

* File › From table… makes a diagram from rows pasted from a spreadsheet: an
  org chart from name, role and manager, or a flowchart from step, next step
  and label. It goes on a page of its own, laid out automatically.

## 10.1.48

### New features

#### Diagram

* Four new shape libraries, all drawn by WorkSuite: Floor plan (room, wall,
  door, window, stairs, table, desk, sofa), UML (class, actor, use case,
  component, note, package), BPMN (start and end events, task, gateway, pool)
  and Cloud architecture (virtual machine, container, function, queue, load
  balancer, object storage). They export to VSDX like every other shape.
* The shape panel's libraries fold open and closed; the four everyday ones
  start open.

## 10.1.47

### New features

#### Diagram

* Auto-layout: Arrange › Layout ↓ (org charts and trees) and Layout →
  (flowcharts) arrange the selected shapes, or the whole page, following the
  lines between them. In a tree each manager sits centred over their team; a
  flowchart is laid out in steps, ordered to cross fewer lines, and a line back
  to an earlier step goes round the side. The page grows if the result needs
  more room. One Undo puts everything back.

### Fixes

#### Diagram

* An elbow line between two shapes joined on the same side now goes round
  them instead of through them.

## 10.1.46

### New features

#### Project

* Part-time assignments: a percentage after a name in the Owner column, like
  "Priya 50%", puts that person on the task part time. The workload view adds
  up the shares, and someone is over-allocated only above 100% on a day.
  Assignment units are saved in Project XML and read back from it.

## 10.1.45

### New features

#### Project

* Status date: Schedule › Status date marks the day progress was reported on,
  as a dashed line in the Gantt chart. Tasks short of the progress expected by
  then get an amber outline, and the status bar counts how many are behind and
  late.
* Actual dates: setting progress records when a task really started and, at
  100%, when it finished. Actual dates and the status date are saved in Project
  XML and read back from it.

## 10.1.44

### New features

#### Project

* Workload: View › Workload shows each person's task-days per week, from the
  names in the Owner column (separate several with commas). A week where
  someone has two tasks on the same day is marked red.
* Over-allocation warnings: the Gantt chart outlines the tasks that clash for
  someone, and the status bar names who is over-allocated.

## 10.1.43

### Fixes

#### Project

* Opening a Microsoft Project file (.mpp) in WorkSuite Project now says how to
  bring it across: in Microsoft Project, File › Save As, XML Format, then open
  that file. Before, it failed with a confusing error. The format is closed, so
  WorkSuite Project reads Project XML instead.

## 10.1.42

### New features

#### Diagrams in documents, spreadsheets and presentations

* The WorkSuite Diagram plugin draws a diagram right in a document, a
  spreadsheet or a presentation: Plugins › WorkSuite Diagram opens the Diagram
  editor, and Insert puts the diagram in as a picture. Double-clicking it
  later opens the diagram again to change it. Without Pro the diagram opens
  read-only

## 10.1.41

### New features

#### WorkSuite Diagram

* Visio drawings: open .vsdx files to edit them, and export diagrams as
  .vsdx. Pages, shapes with their outlines (including shapes defined in
  masters), text, colours, line widths and rotation, and connectors glued to
  their shapes come across; what a WorkSuite diagram cannot hold yet
  (pictures, shape data, background pages) is listed when the file opens

## 10.1.40

### New features

#### WorkSuite Project

* Project XML: open plans saved as Project XML by Microsoft Project and
  other planning tools, and export WorkSuite plans as Project XML. Tasks and
  their outline, durations, dates, progress, milestones, notes, constraints,
  links of every type with lag, and the people assigned travel both ways;
  anything a file had that could not be read is listed when it opens

## 10.1.39

### New features

#### WorkSuite Project

* Scheduling: the Schedule tab schedules the plan from its links on a
  working calendar (Standard, or Sri Lanka with its fixed-date public
  holidays), honours start no earlier than, must start on and finish no later
  than, and shows the critical path in red
* Baselines: save the plan as it stands, then see it as grey bars under the
  tasks and how many working days each task is late or early

### Fixes

#### WorkSuite Project and WorkSuite Diagram

* Double-clicking a cell or a shape now edits it; before, nothing happened
  and typing went into the task name

## 10.1.38

### New features

#### WorkSuite Project

* The Project tile on Home opens WorkSuite Project in a tab: a task list with
  outline levels, durations, dates, progress and owners beside a Gantt chart
  with summary bars, milestones, links of every type and today's line. Edit
  in the cells or drag the bars; Insert, Delete, Tab and Shift+Tab, undo and
  redo work as in a spreadsheet. Saves .wsproj files, exports XLSX and CSV,
  prints and saves as PDF

#### WorkSuite Diagram

* The Diagram tile on Home opens WorkSuite Diagram in a tab: flowchart,
  basic, org chart and network shapes; connectors that stay attached and
  follow their shapes; grid snapping and alignment guides; text, colours,
  layers, pages, grouping and alignment. Saves .wsdiagram files, exports PNG
  and SVG, prints and saves as PDF

#### Licensing

* Anyone can open, read, print and export projects and diagrams; creating
  and editing them is part of WorkSuite Office Pro. Without Pro a file opens
  read-only and says why

#### Start page

* Home's PDF editor card is back, so the quick actions fill two rows; the
  Local files and Connected cloud storage sections match the theme

## 10.1.37

### New features

#### Licensing

* WorkSuite Project and WorkSuite Diagram are licensed as decided: viewing
  their files is free, creating and editing them is Pro. The local AI service
  knows the two new Pro keys, project.edit and diagram.edit, ready for the
  editors; a lapsed licence still opens every file read-only. Nothing changes
  for users yet

### Fixes

#### PDF Editor

* Signatures: about one in sixteen signed PDFs showed the signer's certificate
  without its issuer, and its signature as not intact, when the signature's
  last byte ended in a zero digit. The signature is now read to the length its
  own header gives instead of trimming zeros

## 10.1.36

### New features

#### Start page

* WorkSuite Project and WorkSuite Diagram on Home: the quick actions gain
  Project and Diagram, four cards to a row. Each opens a page with what the
  app does today and the stages of its roadmap. Diagram opens Visio drawings
  (VSDX, VSD, VSDM) in the diagram viewer; Project cannot create files yet

### Fixes

#### Start page

* The Drive account panel's expired state matches the theme: it no longer
  fills with the warning colour or says "Session expired" four times. The
  message is in the normal text colour, the badge shows only while
  reconnecting, and Reconnect is the theme's main button

## 10.1.35

### New features

#### Editors

* The editors' messages name the WorkSuite Document Engine: errors that sent
  users to their "Document Server administrator" (rights, file size, security
  token, fonts) now say "WorkSuite Document Engine administrator", in every
  editor and in the languages that keep the English name. The licence notice
  in About stays as it is

## 10.1.34

### New features

#### PDF Editor

* Remove hidden information: PDF Tools › Remove hidden info saves a copy of the
  PDF without what a reader does not see but could still pull out of the file:
  document information and XMP metadata, JavaScript, attached files, comments
  and highlights, page thumbnails and other programs' private data. Links and
  form fields stay, earlier saved versions inside the file are dropped, and the
  copy lists what was removed. Layers are kept as they are and the copy says so.
  A PDF with parts that cannot be read is refused rather than saved damaged
* Check PDF/A: the PDF/A button's menu checks the saved PDF against the main
  PDF/A-2 requirements (identification, colour profile, embedded fonts, no
  scripts or forbidden actions, printable annotations, no encryption and more)
  and lists every problem in plain words. It checks the structure of the file,
  not the page content, and says so
* Compare: PDF Tools › Compare compares the PDF with an earlier version and opens
  a copy with the differences marked: added words highlighted, removed or
  replaced text in notes, in any script. The whole text is compared, so text
  that only moved to another line or page is not a change, and a summary lists
  the changes and their pages. Pictures and layout are not compared

### Fixes

#### PDF Editor

* Protect on a PDF/A file now explains that PDF/A files cannot have a password,
  instead of failing with an internal error

## 10.1.33

### New features

#### Branding

* New loading icons from the WorkSuite set: WorkSuite Office opens with the
  "flash" logo (its squares flash white, then a light sweep) and its name, on
  dark navy, both in the first window and on the start page, so the two match.
  The opening screen stays up for at least one flash and shows the still logo
  when reduced motion is asked for
* Every loader now uses the same "assemble" logo (the squares build up, hold,
  then come apart): on the start page, in a tab that is opening a document and
  on downloads, where it used to turn in quarter steps

### Fixes

#### Security

* Fixed the licence link command being able to open any file or program: the
  desktop shell now opens only the app's own licence (the GNU AGPL page, or the
  EULA or LICENSE file installed with WorkSuite Office) this way

#### macOS

* The start page's About and Settings show the WorkSuite Office version and
  its licence on macOS too, and the licence link opens the licence

#### Voice typing

* Fixed the link to the microphone settings in voice typing doing nothing when
  the microphone was blocked: it now opens the system's microphone privacy
  settings on Windows and macOS. WorkSuite Office opens only those settings and
  secure web pages this way

## 10.1.32

### New features

#### Licensing

* WorkSuite Office Pro: enter a license key to unlock the Pro features — OCR,
  PDF signing, converting to Excel and PowerPoint, and the AI assistant. The key
  is verified on the computer itself (no network needed) and checked with the
  download center for revocation and seats; Pro keeps working offline for up to
  30 days between checks. With no key, everything else — viewing and editing,
  stamps, merge, form filling and redaction — stays free
* Manage Pro from the start page: Settings > WorkSuite Office Pro shows the plan,
  which features Pro unlocks, and a box to enter or remove a license key
* Using a Pro feature without a license — PDF signing, converting to Excel or
  PowerPoint, text recognition, or the AI assistant — now explains that it needs
  Pro and offers to upgrade, instead of a plain error

#### Branding

* The loading icons are the animated WorkSuite logo: on the start page it
  builds up and comes apart, and in a tab that is opening a document and
  on downloads it turns in quarter steps

#### Sinhala

* Sinhala voice typing works out of the box: Voice typing on the Sinhala
  Tools tab listens in Sinhala and writes what you say at the cursor, in the
  Sinhala font. The speech engine and a Sinhala speech model come with WorkSuite
  Office, so there is nothing to install or set up, and your voice stays on
  your computer. Measured on recordings of native speakers it gets about
  96 % of letters right (WER 0.23, CER 0.04); see build/speech/EVALUATION.md

### Fixes

#### Security

* Fixed a web link being able to install a plugin from anywhere without asking:
  an install-plugin link now takes only a plain plugin name from the plugin
  store, and WorkSuite Office asks before installing it
* Fixed a plugin package being able to write files outside the plugins folder:
  a plugin's folder name is now required to be a real identifier, so a crafted
  one in the package cannot place files elsewhere when the package is opened
* Restoring an earlier version of a PDF no longer writes through a symbolic
  link left at the name it picks (on Windows the previous exclusive-copy check
  missed a dangling link); the restored copy goes to a fresh name instead

#### Windows

* The Windows installer no longer installs an update service that WorkSuite
  Office does not use. Updating to this version removes it

#### Sinhala and Tamil

* Fixed Sinhala and Tamil text exported to PDF (and drawn where the text's
  own font has no Sinhala or Tamil letters) coming out invisible or as
  maths symbols: most Sinhala letters, every vowel sign and the virama were
  given to a fallback font that does not draw them, although Noto Sans
  Sinhala comes with WorkSuite Office. The fonts are looked up again once
  after the update
* Tamil text has a font: Noto Sans Tamil now comes with WorkSuite Office

#### Linux

* Fixed the rpm package (Fedora, openSUSE, RHEL) not being made: its file
  list named two programs WorkSuite Office does not have
* Fixed WorkSuite Office not starting on Linux: it stopped at once with
  "libicui18n.so.55: cannot open shared object file". The package now
  includes the ICU libraries its Qt needs, and every Linux build checks that
  each of its programs finds its libraries
* Fixed the Local AI service not starting on Linux, so voice typing,
  transcription, read aloud and the AI tools did not work: packaging stripped
  it, which breaks it. The same for the rpm package
* Fixed New document templates on Linux being copied to the top folder of the
  computer when xdg-user-dir is not installed

#### PDF

* Fixed the explanation at the top of the Version history, Sign, Crop,
  Stamp, Protect, Split and recognised-text dialogs running over the
  rows under it when it took more than one line
* Fixed the copies the PDF Tools and Convert make opening in a tab that
  says "Check your Internet connection": the new PDF or document now opens
  in its tab
* Fixed the PDF Tools (protect, stamp, merge, images to PDF, form data, sign,
  page size, versions) waiting for ever on "Please, wait..." and never
  making their file: their requests to WorkSuite Local AI went out without
  their settings

#### Documents

* Fixed a document saved as RTF losing its Normal style: the RTF had no
  default paragraph style, so plain paragraphs changed font and spacing when
  the RTF was opened again, here or in another program
* Fixed every style of a document that went through RTF being marked as an
  e-mail style
* Fixed pictures in a document saved as an e-book (EPUB) not showing in many
  e-book readers: they were left inside the page instead of being stored as
  files of the book, and JPEG pictures were labelled as PNG. A book with no
  language set now says en, not the invalid en-EN

#### Spreadsheets

* Fixed an OpenDocument spreadsheet saved as Excel making a file that strict
  programs refuse to open: its list of number formats was written wrongly
* Fixed dates, times and amounts in an OpenDocument spreadsheet that
  WorkSuite Office saved showing as plain numbers (46024 for a date) when it
  was opened again or saved as Excel
* Fixed percentages, scientific numbers and fractions in an OpenDocument
  spreadsheet losing their decimals when opened or saved as Excel (0.0%
  became 0%)
* Fixed an OpenDocument spreadsheet saved as Excel naming each sheet's
  selected cell wrongly, so that strict programs refused the file

#### WorkSuite

* Files saved by WorkSuite Office now say WorkSuite Office as the program
  that made them, not ONLYOFFICE: in Word, Excel and PowerPoint files, in
  OpenDocument files and in PDF files
* The AI tools are in one AI tab: the editors showed two tabs captioned AI

* Fixed the first words of a dictation being lost while the speech model was
  still starting, and the start of a sentence going missing or turning into
  invented words when a recording was transcribed
* Fixed voice typing saying WorkSuite Local AI is not running the first time
  it is used after WorkSuite Office starts
* Fixed dictated text written live being lost when voice typing switched to
  recording on a slow computer
* WorkSuite Local AI answers a request whose address has a broken %-escape
  as a bad request, not as an internal error
* Fixed a recording made with a quiet microphone being transcribed as nothing,
  without an error: speech below a fixed loudness was all taken for silence.
  The level now follows the recording
* Fixed Sinhala voice typing and transcription now and then writing a line of
  repeated letters instead of what was said: recognition uses the speech
  model's whole listening window again. It is slower, about 1.6 times the
  length of the speech on a 4-core computer

#### Sinhala

* Fixed letters going missing when typing Singlish quickly, above all right
  after opening a document: "mama gedhara" could become මම එදර. The editors
  dropped keys typed while a Singlish word was being written; they now keep
  them and type them in order. A word finished before its suggestions arrived
  is now written too, instead of staying in English letters
* Fixed Singlish suggestions never offering a word that starts with a long ආ
  when it is typed with one "a": ayubowan now suggests ආයුබෝවන්

## 10.1.31

### New features

#### Branding

* The WorkSuite Office icon from the WorkSuite icon pack, in the brand blue,
  cyan and navy: the app on Windows, macOS and Linux, the setup wizard, the
  title bar logo, About and the start page

## 10.1.30

### New features

#### Branding

* A new WorkSuite Office icon: a light tile with a blue and a cyan page. It is
  the app's icon on Windows, macOS and Linux, and appears in the setup
  wizard, the title bar logo, About and the start page

## 10.1.29

### New features

#### Sinhala

* On macOS the Sinhala fonts (Noto Sans and Serif Sinhala, Malithi Web) now
  ship in the app for the editors, and the app installs them into the user's
  fonts at launch, so every app on the Mac can use them

## 10.1.28

### New features

#### Offline

* Help works without internet. The help pages ship with the app on Windows
  and Linux (now in the main deb and rpm), and say WorkSuite instead of
  ONLYOFFICE. Help is back in each editor's File menu
* An exported AI model (`.wsmodel`) carries the engine that runs it, so
  importing it on a computer with no internet sets up both. The engine must
  match the catalog for that computer
* The Sinhala fonts (Noto Sans and Serif Sinhala, Malithi Web) are installed
  for every app on the computer on Windows and Linux, not only the editors

## 10.1.27

### Fixes

#### Offline

* The start page no longer waits on WorkSuite when there is no internet,
  including on a network with no internet access. After one failed request
  it shows your saved lists and the offline banners straight away, and it
  checks again every 15 seconds
* WorkSuite requests time out after 10 seconds instead of 30, and Drive
  downloads and uploads stop after 30 seconds with no data

## 10.1.26

### Fixes

#### Build

* 10.1.25 did not compile on Linux or Windows (a missing include in the tab
  bar's All tabs menu); 10.1.26 is the same release with that fixed

## 10.1.25

### New features

#### AI

* Settings › AI & MCP Connectors: AI providers (OpenAI-compatible, Ollama,
  custom) with a connection test, model list and default provider and model;
  MCP servers over stdio or Streamable HTTP with discovery of tools,
  resources and prompts, a tool tester and an activity log
* Every MCP tool call asks first, with "always allow" choices you can revoke;
  keys are kept in Windows Credential Manager or libsecret

#### Home

* Quick actions (Document, Spreadsheet, Presentation, Open file, From
  template) and Pinned files, Local files and Connected cloud storage shelves

#### Window

* Title bar with the WorkSuite Office icon and name, a Home tab with a house
  icon, a window frame that follows the app's theme, an "All tabs" menu when
  tabs overflow, and the last session's files reopened at start

### Fixes

#### Tabs

* A file reached through a path in different letter case or with other
  slashes no longer opens a second tab

## 10.1.24

### New features

#### Branding

* The app and the editors name WorkSuite Office, not ONLYOFFICE, in every
  language: menus, dialogs, file types, the update service and the
  editors' window titles
* Links that led to onlyoffice.com now lead to WorkSuite: help to
  worksuitecloud.com/help, feedback and support to
  worksuitecloud.com/support, downloads to download.worksuitecloud.com and
  the website to worksuitecloud.com
* The licence notices and the About attribution to ONLYOFFICE by Ascensio
  System SIA stay as they are

### Fixes

#### Start page

* No online template gallery or Box and Dropbox connections that ran on
  ONLYOFFICE servers

#### Build

* The editors' branding is a build patch that the Check workflow tests
  against the upstream sources, so a change upstream fails the check
  instead of the build

## 10.1.23

### New features

#### Installer

* The Windows installer's licence page shows the WorkSuite Office Terms of
  Use, followed by the complete GNU AGPL-3.0 that covers the source code
* The Terms of Use are installed with the app as TERMS.txt, next to
  LICENSE.txt and 3DPARTYLICENSE.txt, and the Start menu has a WorkSuite
  Office Terms of Use link
* The installer's copyright reads Livezen Technologies LLC, based on
  ONLYOFFICE by Ascensio System SIA and contributors

### Fixes

#### Installer

* English is the installer's fallback language when Windows uses a language
  it has no translation for

## 10.1.22

### New features

#### PDF Editor

* Recognise text (OCR): a new dialog with a fixed header and footer and
  settings in sections that scroll, in the editors' light and dark themes
* Languages: search over the installed languages, and the last selection
  is remembered
* Pages and output as cards: All pages and Current page with the page
  count, Selected area and Import image; Searchable PDF, Word, PDF/A and
  Extract text
* Scan enhancement: Enhance contrast, which stretches faint or grey scans
  before recognising, next to straighten, upright and black and white, each
  with what it does
* While recognising: the percentage, page x of n, the stage and the elapsed
  time, with the settings locked and Cancel at hand; the dialog then says
  whether it finished, was cancelled or failed, with View results for
  extracted text and Try again

### Fixes

#### PDF Editor

* Recognised text shows each line in its own direction, so Arabic and other
  right-to-left text reads right to left
* A second recognition can no longer be started while one is running

## 10.1.21

### New features

#### Sinhala Tools

* Right-click on selected text: a Sinhala Text Conversion submenu with
  Convert to Sinhala Unicode, Convert Unicode to Legacy Font, Auto Detect &
  Convert, Select Target Font (remembered) and Open Advanced Converter
* Shortcuts: Ctrl/Cmd+Shift+U converts the selection to Unicode, and
  Ctrl/Cmd+Alt+Shift+L to the chosen legacy font (Ctrl/Cmd+Shift+L stays the
  editors' bulleted list and filter)
* Convert Sinhala Text: the original and the converted text side by side,
  the direction the text needs detected and recommended, and Refresh fonts
  after a font is installed

### Fixes

#### Sinhala Tools

* Unicode to DL Manel (and DL-Sarala, Kumudu and the rest of its family)
  writes rakaransaya: ප්‍ර became the letters with a stray joiner
* The Convert preview no longer shows a missing legacy font's Latin letters
  as if they were Sinhala: it shows what the text will read as once the font
  is installed
* Characters a legacy font has as other letters (a comma is ල in FMAbhaya)
  are listed with what they will show as, before anything changes
* Sinhala Unicode with English words opens the Convert dialog the right way

## 10.1.20

### New features

#### PDF editor

* Sign with a certificate on this computer: the Windows certificate store,
  the macOS keychain, and smart cards or USB tokens through them, as well as
  a certificate file. The card or token may ask for its PIN; the private key
  never leaves it

#### Local AI service

* The computer's signing certificates are listed, and a PDF is signed by the
  operating system with the one chosen

## 10.1.19

### New features

#### PDF editor

* Recognise text can recognise an area of the current page, chosen by
  dragging over it, or an image file, and show the text to check and copy:
  the words the recognition was unsure of are marked
* More recognition languages: 27 more, such as Hindi, Arabic, Chinese,
  Japanese, French and German, can be added from the Recognise text dialog.
  Each is downloaded once and checked

#### Local AI service

* OCR languages: list, add (checked download), serve to the editor, remove

## 10.1.18

### New features

#### PDF editor

* Sign: sign a copy of a PDF with a certificate file (.p12 or .pfx), with an
  optional signature box on the page, and check the signatures of a PDF:
  whether it has changed since it was signed
* Page size: crop page margins, or resize every page to A4, Letter, A3, A5
  or Legal
* Versions: a version of each PDF is kept on this computer when it is opened
  with changes, and on request; Version history opens an earlier one as a
  copy

#### Local AI service

* PDF signing and signature checks, crop and resize, and a local version
  history of files

## 10.1.17

### New features

#### PDF editor

* Convert to Excel: tables in the PDF become rows and columns, one sheet per
  page, with amounts stored as numbers
* Convert to PowerPoint: one slide per page
* PDF Tools has a Form data button: fill a form from a JSON, CSV or XFDF
  file, save a form's answers in one of those formats, or flatten the form
  so its answers become part of the page

#### Local AI service

* PDF to Excel and PowerPoint, and form data export, fill and flatten

### Fixes

#### PDF editor

* Spreadsheets and presentations can now be made from a PDF (PDF-02)

## 10.1.16

### New features

#### PDF editor

* Recognise text (OCR) can clean up scans first: straighten tilted pages,
  turn sideways and upside-down pages upright, and make pages black and
  white with specks removed. Straightening and turning upright are on by
  default

### Fixes

#### PDF editor

* Recognised pages keep a sharper picture: colour pages are saved at a
  higher JPEG quality than before, and black and white pages as PNG

## 10.1.15

### New features

#### PDF editor

* PDF Tools has a Stamp button: headers and footers (left, centre and
  right), page numbers, Bates numbers with a prefix and a start number, and
  a text watermark, on all pages or a range. Text can hold the page number,
  page count, Bates number, date and file name. The stamped copy is saved
  next to the PDF and opens in a new tab
* PDF Tools has a From images button: a new PDF from PNG and JPEG images,
  one page each

#### Local AI service

* A stamp job for PDFs (headers, footers, page and Bates numbers,
  watermarks)

### Fixes

#### Local AI service

* Stamp text with letters the standard PDF font cannot show is refused
  instead of printing question marks

## 10.1.14

### New features

#### PDF editor

* PDF Tools has a Protect button: save a copy of the PDF with a password to
  open it, or with printing, copying and changes restricted by a
  permissions password, encrypted with AES-256. The copy is saved next to
  the PDF and opens in a new tab; the PDF itself is not changed

#### Local AI service

* PDF jobs on files on this computer: merge, split, rotate, protect,
  unprotect and images to PDF (API 1.4, capability pdf). They run in the
  service, so nothing has to be downloaded

### Fixes

#### Local AI service

* A PDF unlocked with its password no longer keeps its old encryption
  dictionary, which made some readers treat the copy as protected

## 10.1.13

### New features

#### PDF editor

* The Pages tab is now PDF Tools, with a Merge button: add other PDFs at the
  end, then save the result as a new PDF. Insert, Replace, Duplicate,
  Extract and Split are in the same tab

### Fixes

#### Start page

* The PDF tools row is gone from Home: the tools are in the PDF editor. The
  PDF editor card in Create New still opens a PDF

## 10.1.12

### New features

#### PDF editor

* A new Pages tab: insert the pages of other PDFs before or after the
  current page or at the end, replace pages with the pages of another PDF,
  duplicate the selected pages, extract pages to a new PDF, and split the
  PDF into several PDFs by page ranges or every N pages. Dragging page
  thumbnails still reorders pages
* Extract and Split ask where to save each new PDF, then open the original
  PDF again, unchanged

#### Start page

* PDF tools on Home: Merge PDFs, Split PDF and Extract pages. Each one opens
  a PDF in the PDF editor and goes straight to the tool. The Merge, Split
  and Extract pages cards of AI Tools do the same instead of asking the AI
  chat

### Fixes

#### Start page

* The Merge, Split and Extract pages cards no longer send a request to the
  AI chat, which could not change PDF files

## 10.1.11

### New features

#### Start page

* Create New's PDF form card is now PDF editor: it opens a PDF from your
  computer in the PDF editor

### Fixes

#### Start page

* Main buttons (New, Upload, Add account) are a solid colour with a fine
  edge; in dark themes they are a crisp near-white instead of a washed-out
  grey, and a disabled one is a muted grey instead of fading out
* Reconnect beside "Session expired" matches the amber badge, with a refresh
  icon
* The account, New, file and filter menus match the WorkSuite menus: rounded
  rows, smaller text, inset dividers and single-colour icons; the New menu's
  file icons are no longer cut off

## 10.1.10

### New features

#### Start page

* One file explorer on Home: Recent, My Drive, Shared with me, Starred and
  This computer are tabs of one list instead of two lists on top of each
  other. Recent shows the files you opened on this computer together with
  the files you recently opened in WorkSuite Drive, each once
* One toolbar for every tab, which stays in view as you scroll: search, file
  type, source, sort, list or grid, refresh, and New or Open file
* Each tab keeps its own search, filters, sort, layout and scroll position,
  and loads its files only when you open it
* Create New has new single-colour icons on plain cards, five in a row when
  there is room

### Fixes

#### Themes

* The start page follows the app's theme everywhere: the navy and blue
  backgrounds, selections, tabs and borders of Home, WorkSuite Drive,
  Templates, Clouds and Settings are gone, in light, dark and custom themes
* A theme change repaints the whole start page at once, and the start page
  opens in the saved theme
* Custom dark themes are treated as dark themes
* Text and buttons pass the contrast check in the White, Night, Dark, Gray
  and Contrast Dark themes

#### Templates

* Template pictures sit on plain theme surfaces and keep their own colours;
  a template without a picture shows its document type, and pictures show a
  placeholder while they load

#### Settings

* The Accounts panel, the WorkSuite settings menu, Add account and the
  account badges use the theme's colours

## 10.1.9

### Fixes

#### macOS

* WorkSuite Office no longer quits as it starts on macOS 26: the menu's
  Check for Updates item replaced itself while the main menu was loading,
  which macOS 26 stops with "WorkSuite Office quit unexpectedly" (10.1.5
  and 10.1.6)
* The app's process is WSOffice instead of ONLYOFFICE, in Activity Monitor,
  Force Quit and crash reports. Updates and settings carry over
* The editor window's placeholder title says WorkSuite Office

## 10.1.8

### New features

#### WorkSuite Cloud

* Your personal cloud opens without a second trip to the browser: once you
  have signed in to WorkSuite Cloud, WorkSuite Office opens its workspace
  through WorkSuite Cloud itself, when WorkSuite Cloud offers it
* When the workspace does not know your account yet, or WorkSuite Cloud
  cannot open it, the sign-in page of the workspace opens in the browser as
  before

## 10.1.7

### New features

#### WorkSuite Cloud

* Sign in with WorkSuite Cloud: a Personal account signs in from the start
  page's sign-in dialog or Settings › WorkSuite › Add account, in your web
  browser at account.worksuitecloud.com, with two-step verification or a
  passkey if your account uses them. WorkSuite Office never sees your
  password
* Your personal cloud: after signing in, WorkSuite Office opens your
  WorkSuite Cloud workspace by itself and its Drive is on the home screen.
  Documents open, edit and save there like any WorkSuite Drive document, and
  every save is a new version
* Settings › WorkSuite lists your WorkSuite Cloud account with the state
  and storage of its workspace, Open my cloud, and Sign out of WorkSuite
  Cloud, which also signs its workspace out
* A workspace that is still being set up, or waits for your email address to
  be confirmed, says so instead of failing

## 10.1.6

### New features

#### Sinhala Tools

* Smart Typing: English and Sinhala word suggestions in a popup at the caret,
  in documents, presentations and spreadsheet text cells. They work with
  Sinhala input off (English), on (Singlish), and for Sinhala typed with the
  system keyboard
* English: completion, next-word prediction, spelling correction (recieve →
  receive), capitalisation and light grammar (a/an, repeated words, "could
  of"), and a business and technical vocabulary
* Sinhala: Singlish ranking that puts known words and inflections first
  (kanna → කන්න, කන්නට, කන්නේ), Unicode completion (ලිය → ලියන්න, ලියනවා,
  ලියවිල්ල), normalisation fixes and alternative spellings; legacy font output
  still works
* Smart Mixed input mode (was Smart Auto): English or Singlish decided word by
  word ("meeting eka" → meeting එක), with code-switch markers, context and
  learned choices
* Keys: Tab accepts, Enter accepts only a selected item, Space writes Singlish
  as configured, Esc closes, Ctrl/Cmd+Space opens the suggestions
* Sinhala Tools › Suggestions › Settings: source toggles, word count, delay,
  accept key, Unicode or legacy output, and a personal dictionary that learns
  your words (kept on this computer)
* Optional local AI suggestions, asked once per pause in typing and cancelled
  by the next key

### Fixes

#### Sinhala Tools

* Suggestions no longer stop when Sinhala input is off
* Enter with no suggestion selected is a normal Enter (documents)
* No suggestions while a spreadsheet formula is typed

#### Builds

* The macOS build now runs on a push to office-v10, like the Windows and Linux
  builds; it was dispatch-only, so a release could be cut with only two platforms

## 10.1.5

### New features

#### Local AI

* WorkSuite Local AI runs on this computer through the bundled worksuite-ai
  service: voice typing, file transcription, read aloud, writing commands on
  the AI tab with a review panel, and inline suggestions. Engines and models
  download as signed packages from the Update Center, and nothing leaves the
  computer unless cloud AI is allowed
* Settings › AI models lists, downloads and removes models, shows their size
  and storage, and follows the organisation's AI policy

#### Home screen

* Redesigned home screen: compact Create new cards (Document, Spreadsheet,
  Presentation, PDF form, From template), one page scrollbar and full-width
  sections
* WorkSuite Drive on the home screen: Recent, Shared with me, Starred and My
  Drive tabs, type filters, search, sort, list and grid views, multi-select,
  and row and right-click menus that follow your permissions
* Recent files: search, filters, sort, list and grid views, Remove from Recent
  and Clear recent history
* The home screen keeps its scroll position and filters when you come back
  from an editor

#### Clouds

* Clouds › WorkSuite Drive is a full file browser once connected: My Drive,
  Recent, Shared with me, Starred and Trash, with breadcrumbs, search,
  sorting, resizable columns, list or grid, compact or comfortable rows and a
  details panel with activity
* Upload and download with progress, new folder, rename, move, copy, star,
  share, version history, PDF preview, and delete or restore from Trash, each
  offered only when your permissions allow it
* Documents open in a new tab and save back to the same Drive file

#### Templates

* A redesigned Templates page: search, searchable Category, Purpose and
  Language filters, sort, grid or list, and compact tabs
* Template preview with Use Template and Favorite, plus Favorites, Recently
  used, My Templates and organisation templates from WorkSuite accounts

#### WorkSuite accounts

* A full-width account panel with an account menu (switch account, add
  account, Manage accounts, Disconnect) and a searchable organisation picker

#### Updates

* Settings › WorkSuite › Updates shows live download progress on macOS and
  Windows, with Cancel and the download size. On Windows the installer's
  length and Ed25519 signature are checked before it is kept

#### Settings

* A Document Preferences section ("Open file", spelling language detection),
  sharing its values with Settings › General

#### Sinhala Tools

* Legacy fonts DL-Sarala, DL-Nisansala, FS-Kapila, FS-Dilrukshi, Kumudu,
  Ranaviru, Hemawathy and Anuradha convert with the DL Manel map, are
  recognised automatically and can be chosen as the target font
* Provisional maps for Thara and Padma and for Kandy, Lankanatha and
  Lankapura; characters a map does not cover yet are listed before anything
  changes
* Malithi Web is offered as a Unicode Sinhala font

#### Design

* The start page's WorkSuite screens use WorkSuite Desktop's colours, sizes,
  buttons, menus and checkboxes, in light, dark and high contrast

### Fixes

#### WorkSuite accounts

* An expired session shows "Session expired" with Reconnect, which signs the
  same saved account in again and opens only one sign-in window
* Two accounts on one WorkSuite server no longer share an editor session;
  opening a document as the other account asks first
* Disconnect asks first and keeps the account so you can reconnect

#### Clouds

* Clouds showed only a "WorkSuite Drive, Connect" row on an empty page

#### Home screen

* Recent files no longer scroll in their own box
* Tooltips and menus stay attached to their buttons and appear above dialogs

#### Templates

* Thumbnails are no longer cut off, the page scrolls as one, and filters stay
  set when switching tabs

#### Sinhala Tools

* A kombuva before a consonant with al-lakuna now converts to the right vowel
  sign

## 10.1.4

### New features

#### Sinhala Tools

* Type Singlish straight into a document in four input modes: English,
  Sinhala Unicode, Sinhala legacy font and Smart Auto. Each word is written in
  the chosen Sinhala font, or encoded for a legacy font and written in it, as
  one undo step. Ctrl+Shift+Y turns typing on and off
* A Sinhala font menu and a searchable font picker with samples and whether
  each font is installed; legacy fonts without a character map are shown but
  can't be chosen
* Word suggestions from the word list, common Singlish spellings and your own
  picks, with optional local AI suggestions (off by default)
* Convert to legacy opens a dialog to choose the font or convert the other
  way, check that the font is installed, preview the result and see
  characters the font can't show

#### Settings

* Settings › WorkSuite is redesigned: Accounts, WorkSuite Drive, Updates,
  Advanced and About sections, readable in dark mode, usable by keyboard,
  with locked settings still locked
* An add-account wizard: check the server, continue as a WorkSuite Desktop
  account or sign in with another, then check the session. Each account can
  be signed in, reconnected, switched to, signed out or removed
* WorkSuite Drive shows a compact "Connect your WorkSuite account" card with
  one account picker, and a connection summary once signed in

#### Branding

* A new WorkSuite Office app icon on macOS, Windows (app and installer) and
  Linux, with new installer artwork and About and start page logos
* The loading screen is the navy WorkSuite Office animation; it plays offline
  and shows a still frame when reduced motion is on

### Fixes

#### Settings

* About WorkSuite Office opened empty; it now shows the product, version,
  developer (Livezen Technologies LLC), copyright and website
* Add account and every other WorkSuite dialog (Sign in, New document, Move,
  Versions, Share, Open link) opened invisibly behind the dimmed page

#### Sinhala Tools

* Every ribbon button showed the same icon; each now has its own, for light
  and dark themes at every display scale, with a tooltip
* Convert to legacy left the text in the old font, so it showed as Latin
  letters; the legacy font is now applied with the text in one undo step

#### Start page

* The WorkSuite item in the left sidebar uses an outlined icon like the
  others, in light and dark themes
* The loading screen no longer shows an attribution line

#### AI agent

* The "Connect an AI Model" screen is centred in the whole panel, with an
  evenly wrapped title, and the chat history button lines up with the header

## 10.1.3

### Changes

#### Branding

* The application icon is WorkSuite's everywhere one is set: the Windows
  program and its window, the macOS app, the Linux desktop icons and the
  update service. The icons for each document type are unchanged
* The start page shows the WorkSuite loading screen while the app comes up,
  in place of the turning circle, and holds still under reduced motion
* While the app is busy it shows the brand's four squares, dimming one after
  another, as the web and desktop apps do

## 10.1.2

### Fixes

#### Build

* The Windows build no longer stops on the Sinhala word lists: Git kept
  converting their line endings, so they no longer matched their pinned hashes
* The macOS app builds again: one line of the new upload code did not compile

## 10.1.1

### New features

#### WorkSuite Drive

* Rename, move, copy, move to bin (with Undo), version history with Restore,
  and Share now work inside WorkSuite Office instead of in the browser
  (DRV-08…10)
* An account and company switcher in the WorkSuite Drive header; lists show
  the chosen company's files (DRV-11)
* New from template: your company's templates, by category, beside a blank
  file (DOC-06)
* A WorkSuite link opens with the right account: when more than one account
  could open it, you choose; links to mail attachments open a read-only copy
  that you save to a Drive folder (LNK-04, LNK-05)

#### Settings and administration

* Settings › WorkSuite: your accounts and how each signed in, the default
  server, whether Drive documents open in WorkSuite Office or the browser,
  and updates with the Stable or Beta channel (SHL-08)
* An Update ready banner and dialog with what's new and Restart to update
* Organisations can manage WorkSuite Office: the server, the update channel,
  other cloud services, usage reports and AI functions, through the Windows
  registry or MSI, a macOS configuration profile or a Linux policy file. The
  settings they set are shown and locked (ADM-01, ADM-02)
* Other cloud services (Box, Dropbox, kDrive, Liferay, Moodle, Nextcloud,
  ownCloud, Seafile, Odoo) are hidden unless your organisation allows them
  (CLD-02)
* WorkSuite Office says when a WorkSuite server is too old for it, instead of
  failing to sign in (AUTH-02)
* WorkSuite AI is offered as the editors' AI provider when your server has
  it (AIL-01)

#### Sinhala Tools

* Sinhala input: type Singlish in the document and pick the Sinhala word from
  a list beside the cursor, as with Google Input Tools. Space, Enter or
  punctuation writes the highlighted word, 1 to 9 picks one, Esc keeps the
  Latin letters. It completes longer words and learns the words you pick, on
  this computer only. Turn it on with Sinhala input on the Sinhala Tools tab
  or Ctrl+Shift+Y

#### PDF Editor

* Recognise text (OCR) in English, Sinhala and Tamil on scanned PDFs, on this
  computer: make the PDF searchable, convert it to Word or save it as PDF/A
  (PDF-03)
* Save as PDF/A-2 from the Convert tab (PDF-04)

#### AI agent

* Hide the AI agent panel from its header; it stays hidden until AI Chat or
  Settings › General › Show AI agent panel opens it again

#### Updates and installers

* Windows copies update themselves from the WorkSuite Update Center, with
  signed updates (UPD-04)
* Linux updates through signed APT and RPM repositories (UPD-05)
* Intel Macs get their own build and update feed (UPD-07)
* Builds are code signed once the signing keys are set up: Authenticode on
  Windows, Developer ID with notarisation on macOS, GPG for Linux (UPD-06)

#### Languages

* WorkSuite's own words in Sinhala and Tamil (AIL-02)

### Fixes

#### WorkSuite

* On Linux, your WorkSuite sign-in is kept in the system keyring (GNOME
  Keyring, KWallet, KeePassXC) instead of a file (AUTH-13)
* The About window on macOS shows the WorkSuite Office icon
* The AI agent panel's Connect an AI Model screen fits narrow panels, and its
  header buttons line up
* The Check workflow runs the WorkSuite tests and checks every editor patch
  against the sources each platform builds from

### Known issues

* PDF to Excel and PowerPoint is not available: the editors' converter cannot
  make spreadsheets or presentations from a PDF (PDF-02)
* Offline editing of Drive documents is not available yet (DOC-07)
* Sinhala and Tamil words are machine translations awaiting review
* Sinhala input edits the word being typed with Backspace in documents only;
  suggestions beyond the commonest words are ranked by length
* Updates are signed and code signed only once the keys are added to the
  build; until then the macOS build asks before opening the first time

## 10.1.0

### New features

#### Sinhala Tools

* A Sinhala Tools tab in the editors converts text in the legacy FM Abhaya,
  DL Manel and Kaputa fonts to Unicode Sinhala and back. Convert selection
  takes the font from the text, or guesses it; Convert to legacy writes the
  chosen legacy font; Convert document shows what it will change, then
  converts every run in a legacy font in one step that Undo takes back
* Detect highlights text in legacy fonts, Fonts sets Noto Sans or Noto Serif
  Sinhala on Sinhala text, and Validate lists broken conjuncts, stray
  joiners and vowel signs in legacy order. The panel lists every character
  without a mapping, which is left as it was
* Noto Sans Sinhala and Noto Serif Sinhala come with WorkSuite Office. The
  legacy fonts do not: their licences do not allow it
* Sinhala Tools speaks English, Sinhala and Tamil

### Known issues

* The legacy font maps cover the letters, vowel signs, yansaya and
  rakaransaya; repaya, touching letters and the fonts' other special glyphs
  are listed as unmapped. The maps are checked against WorkSuite's own
  sample texts only, so check converted text before you share it
* Convert document, Detect, Fonts and Validate work in documents; in
  spreadsheets and presentations, convert a selection
* Windows and Linux are on the 10 editors from this version; the Linux
  packages need Ubuntu 22.04, Debian 12 or newer, and there is no .rpm yet

## 10.0.0

### New features

#### All Editors

* WorkSuite Office is now built on ONLYOFFICE Desktop Editors 10.0 (macOS):
  the new editors' look and dark themes, AI Tools, Reading View and new print
  modes in presentations, saving to XLS, PDF redaction and form roles, OFD
  files, and the security fixes of 10.0
* The start page is the new 10.0 one. WorkSuite Drive (sign-in, Recent,
  Shared with me, Starred, My Drive, search, New) is a section of its Home
  page, in light and dark themes, and WorkSuite has its own sidebar item

### Known issues

* After updating, sign in to WorkSuite and to other clouds again: 10.0
  keeps its settings anew
* Windows and Linux stay on the 9.3 editors for now

## 9.3.7

### New features

#### WorkSuite

* On WorkSuite OS, WorkSuite Office signs in to WorkSuite with the account
  WorkSuite OS is signed in to, through its sign-in service. It never asks
  for a password, and other systems sign in as before

## 9.3.6

### Fixes

#### WorkSuite

* Fixed WorkSuite Drive files showing under On this computer on the start
  page. They are listed in WorkSuite Drive's Recent
* Fixed two scrollbars on the start page: the WorkSuite Drive list no longer
  scrolls on its own. It shows ten files, then Show all

## 9.3.5

### Fixes

#### WorkSuite

* Fixed signing in through the browser, or with Continue as through WorkSuite
  Desktop, waiting until it gave up when the link back to WorkSuite Office did
  not arrive. WorkSuite Office now collects the sign-in from the server while
  it waits, so it continues by itself
* Fixed the account switcher and New beside WorkSuite Drive showing white
  with light text. The switcher is an outlined chip and New the accent button,
  as tall as the search box

## 9.3.4

### New features

#### WorkSuite

* Added Paste the sign-in code to the Sign in to WorkSuite dialog. When the
  browser does not hand the sign-in back to WorkSuite Office, copy the code
  the browser page shows and paste it to finish signing in
* Changed Continue as to an account card with the account's initials, name,
  organisation and server; Sign in to WorkSuite beside it is an outlined
  button of the same height

### Fixes

#### WorkSuite

* Fixed signing in through the browser waiting forever when the browser
  ignored the link back to WorkSuite Office

## 9.3.3

### New features

#### PDF Editor

* Added the Convert tab. It converts the PDF to Word (DOCX, DOTX, ODT, OTT or
  RTF), to images (PNG or JPEG, every page in a ZIP file), to text (TXT or
  Markdown), to a web page (HTML) or to an e-book (EPUB or FB2). All formats
  opens the Save as dialog with every format

### Fixes

#### All Editors

* Fixed Feedback & Support opening the ONLYOFFICE support site: it opens
  worksuitecloud.com

#### WorkSuite

* Fixed the Sign in to WorkSuite dialog and button being unreadable in the
  dark themes
* Fixed signing in through WorkSuite Desktop or the browser waiting forever
  when nothing opened: the app opens the sign-in itself, says when WorkSuite
  Desktop is not installed or does not answer, and offers to try again or use
  the browser. Cancel, the close button and Esc end the sign-in

## 9.3.2

### New features

#### WorkSuite

* Added signing in with a WorkSuite account, in the browser or with one click
  through WorkSuite Desktop when it is signed in on the same computer. Several
  accounts can be signed in
* Added WorkSuite Drive to the start page: Recent, Shared with me, Starred,
  My Drive and search, with a picture of each document
* Added opening WorkSuite Drive documents in the editors. Every save is a new
  version of the Drive file
* Added creating documents, spreadsheets and presentations in a WorkSuite Drive
  folder
* Added the WorkSuite item to the start page sidebar. It opens WorkSuite
  Desktop, or WorkSuite in the browser when WorkSuite Desktop is not installed
* Added `worksuiteoffice://` links, which open a WorkSuite Drive document in
  the app
* Replaced the WorkSuite Drive cloud provider with the WorkSuite Drive section
  of the start page

#### All Editors

* Added Save as to any WorkSuite Drive folder for WorkSuite Drive documents
* Added the save status of WorkSuite Drive documents, such as Saved to
  WorkSuite Drive and Offline

#### macOS

* Added updates from the WorkSuite Update Center

## 9.3.1

### Fixes

#### Spreadsheet Editor

* Fixed the issue of displaying the comment author's name when opening a spreadsheet

## 9.3.0

### New features

#### All Editors

* Added the Use AI functions option to the application settings
* Added Box and Dropbox cloud providers
* Added the Pin option to the Recent files and Recent folders lists on
  the start page
* Added the ability to work with files in separate windows (macOS)
* Added the Open File option to the application settings to open a file in a separate
  window (macOS)
* Implemented the ability to add hyperlinks to images, shapes, or groups
* Implemented all settings for texture fills for images
* Updated macro recording in documents, spreadsheets, and presentations

#### Document Editor

* Added Multiple pages view
* Added the Zoom to 100% and Multiple pages buttons to the View tab
* Changed the appearance of comments. Now a user's color is used and
  the beginning and end of the comment are displayed
* Implemented the ability to select words/paragraphs by double/triple-clicking
  the mouse
* Added saving to the `MD` format
* Moved header and footer settings to a separate Header & Footer tab

#### Spreadsheet Editor

* Added support for new functions: `REGEXTEST`, `REGEXREPLACE`, `REGEXEXTRACT`
* Improved work of the `COUNTIF` function
* Added support for dynamic arrays
* Added Solver for solving linear problems (Simplex LP)
* Changed the color of the resolved comment indicator
* Added the ability to select multiple separators when splitting text into columns/pasting
  from the clipboard
* Added the Format button, which combines various functions for working with sheets/rows/columns
* Added support for `TSV` files for reading
* Added options for pasting from the clipboard for the Paste button on the top toolbar

#### Presentation Editor

* Added support for GIF animations playback in the slideshow demonstration mode

#### Forms

* Added the signature settings window with the ability to draw and add text to signatures
* Added the ability to stretch fixed forms to fit the table cell size using
  the context menu
* Added the Protection tab, which duplicates the Protect functionality in the
  `File` menu
* Added saving to the `MD` format

#### PDF Editor

* Added version history
* Added Multiple pages view
* Added the Zoom to 100% and Multiple pages buttons to the View tab
* Implemented a password prompt when enabling the Edit PDF mode if the file is
  protected from editing
* Added support for Link annotations with the ability to add them both to
  an area and to text on a page
* Added the ability to continue editing `PDF` using embedded fonts
* Added the ability to redact text using the auxiliary pop-up toolbar
* Added parameters for printing pages

#### Diagram

* Added print preview

### Fixes

#### Security

* Fixed several vulnerabilities with out-of-bounds read in `XLS` processing/conversion
  (via `FilePass`, `HLink`, `rgXTI`.`itabLast`, `Formula` record `cce`, `ShapePropsStream`,
  and `CRN`.`colLast` records/fields) leading to information leak and `ASLR` bypass
* Fixed vulnerabilities with untrusted pointer dereference in `XLS` processing/conversion
  (via `pictFmla`.`cbBufInCtlStm` and other vectors) leading to information
  leak and `ASLR` bypass
* Fixed a DOM-based XSS vulnerability when executing a macro using dynamic import()
  (CVE-2021-43446, CVE-2023-50883, CVE-2024-44085)
* Fixed the vulnerability in the update service, that allows you to perform actions
  with files with system privileges

## 9.2.1

### Fixes

#### Document Editor

* Fixed word break in Korean

#### Spreadsheet Editor

* Fixed an issue with data overlap when transferring sheets between documents
  via Move or Copy

#### PDF Editor

* Fixed an error when opening a PDF file
* Fixed an error when scrolling pages in a PDF file
* Fixed errors when copying, pasting, and undoing actions with the Find panel in
  PDF Editing mode
* Fixed an error when deleting a page from a document while working with the Find
  panel in PDF Editing mode

#### Security

* Fixed the XSS injection in the Color theme name using a custom Prepared exploit
* Fixed the XSS injection of JS code in the Font field for the Multilevel list
  settings window
* Fixed a vulnerability in the textarea of the comment editing form
* Fixed the possibility of memory manipulation when converting XLS to XLSX,
  which can lead
  to information leakage
* Fixed issues with memory manipulation when converting XLS to XLSX, which can
  lead to RCE

## 9.2.0

### New features

#### All Editors

* Added AI Agent, enabling document generation, PDF form filling, document
  content reading, document analysis, local file operations, MCP Server connection,
  and online information search
* Added the ability to customize keyboard shortcuts
* Added the ability to record some executed actions as a macro in all editors,
  except for PDF

#### Presentation Editor

* Implemented insertion of equations from a third-party resource

#### Forms

* Added local PDF Forms templates
* Implemented the ability to select the role for which new fields will be added
* Implemented the ability to add labels for checkboxes and radio buttons. In
  the filling mode, clicking on the label works like clicking on the checkbox itself

#### PDF Editor

* Added the ability to change color for hidden text (Redact)
* Implemented insertion of equations from a third-party resource

### Fixes

#### Security

* Fixed the vulnerability which allows adding a named range in the protected workbook
  via websocket

## 9.1.0

### New features

#### All Editors

* Added external data for charts. When copying between editors, it's possible to
  select either an embedded file or a link to the source
* Added the ability to enable/disable chart elements
* Added support for the Explosion option (separating a segment of pie and doughnut
  2d charts) for opening
* Added support for the `HEIF` images
* Added the ability to configure the display of resolved/open comments in
  the left panel
* Added preview for cloud templates
* Added the "Spelling language detection" option on the application settings
  page (macOS)
* Added the ability to configure sending notifications from the application via
 the "Notifications & actions" system section for modern OS (Windows 10 and later)
* Added the option to select color mode for the printer in the print preview menu

#### Document Editor

* Implemented support for breaking sections within block content controls
  with any nesting level
* Added a full-featured chart editor. Embedded `XLSX` files are now opened
  instead of
  loading values from the chart cache
* Added support for the `HWPML` text document format for viewing
* Added support for inserting mathematical formulas from the MathML format

#### Spreadsheet Editor

* Add a setting for a general text direction in a cell
* Added support for date filters in pivot tables
* Added some Form Controls (Check Box, Combo Box, List Box, Spin Button, Scroll Bar,
  Button) for opening
* Improved the logic of formulas for mixed data types
* Reduced memory consumption during formula calculations
* Optimized calculation of the `VLOOKUP` and `XLOOKUP` formulas
* Added highlighting of active arguments when entering a formula
* Added translation of formulas into Serbian (Cyrillic), Serbian (Latin) and
  Chinese (Traditional)
* Added support for inserting mathematical formulas from the MathML format
* Moved formatted table settings from the right panel to the Table Design tab of
  the top toolbar.
  The tab appears only when we are working within a table
* Added the ability to rename a sheet by double-clicking on its name without opening
  additional windows

#### Presentation Editor

* Added a full-featured chart editor. Embedded `XLSX` files are now opened
  instead of
  loading values from the chart cache
* Moved Master Slide settings from the Insert tab to a separate tab of the top toolbar
* Added an audio/video player (macOS)

#### Forms

* Improved user experience when working with fields
* Renamed the View Form and Manage Roles buttons to Preview and
  Manage Recipient Roles
* Added support for inserting mathematical formulas from the MathML format

#### PDF Editor

* Added functionality for hiding confidential information - Redact
* Added new annotation types to the Comment section
* Implemented work with Smart Art
* Added support for charts
* Implemented copying and pasting graphic elements and forms

#### Convert

* Added the ability to convert `PDF` and `PPTX` to `TXT` directly

### Fixes

#### Security

* Fixed the XSS vulnerability when processing hyperlinks in documents

## 9.0.4

### New features

#### All Editors

* Added support for woff2 fonts
* Added the Suggest a Feature item to the editors File menu
* Added AI, Photo Editor, OCR, Typograf, Doc2md, LanguageTool, DeepL,
  Thesaurus and Zotero plugins to the distribution with ONLYOFFICE branding
* Added creation of a marker file blocking when opening documents in other applications

#### Document Editor

* Improved usability when working with allowed areas

### Fixes

#### All Editors

* Fixed display of the scroll bar for the Modern Dark theme
* Fixed display of the table creation matrix in the Insert -> Table menu for
  the Modern Light / Dark themes
* Fixed display of the error window when the connection is broken after 2 minutes
  of waiting
* Fixed incorrect undo after composite input of text into an autoshape in the
  Fast Co-editing mode
* Fixed display of translations on the Home and About pages when changing the interface
  language without restarting the application
* Fixed collapsing the toolbar in the More menu after pinning a document to
  the main window
  at 300% scale for Modern themes
* Fixed display of preview for the "Invoice children's style" template in
  Templates > Documents
  in Arabic interface
* Fixed the appearance of scroll when calling the context menu near the window
  borders for the "Recent files" list
* Fixed menu for creating new files for the Dark theme
* Fixed opening files for editing from Google Drive connected via Gnome
  online accounts (Linux)

#### Document Editor

* Fixed the sequence of recording table settings to the file
* Forbidden execution of the Javascript code for a custom property in a document
* Fixed re-applying text formatting in an autoshape using hotkeys
* Fixed an error when reading a color with the "automatic" value or writing it
  to a file
* Disabled the ability to delete text outside the allowed area for filling in
* Fixed deletion of characters when opening the `TXT` file for editing
* Fixed display of the password request window to remove file protection in MS Word
* Fixed recalculating the position of an autoshape with the "Resize shape
  to fit text" flag
  when changing text formatting
* Fixed crash when autocorrecting in a graphical formula (equation)
* Fixed display of the Abstract Numbering Definition Identifier numbering
  in the `DOCX` file
* Removed an incorrect item in the Paste options menu for the "Chart Editor" window
* Fixed display of some hieroglyphs with bold settings on macOS

#### Spreadsheet Editor

* Fixed positioning of RTL text and graphics when saving the `XLSX` file to an image
* Fixed hanging of the editor when copying rows / columns in some browsers
* Fixed formatting change for several cells with mixed text format
* Fixed the size of the pasted image of the copied area when scale is higher
  than 100%
* Fixed display of scroll bars when uploading a new version of the `XLSX` file
  after connection break
* Fixed crash when copying / pasting a cell with conditional formatting in
  the `XLSX` file
* Fixed calculation of number of pages when saving the `ODS` file to `PNG`/`JPG`
* Fixed display of percent sign (%) in combination with a number
* Fixed an error when opening the saved `ODS` file in MS Excel
* Fixed the position when pasting a copied cell range as a Picture (Paste options)
  for an RTL file
* Fixed display of text in the Formula bar in RTL languages
* Fixed crash when when opening a sheet with charts in the `XLSX` file where
  multiple gradient points are used
* Fixed crash when when resizing a line chart with a lot of data in the `XLSX` file
* Fixed printing the selection (Print range > Selection) to the `PDF` file
* Fixed crash on memory when reading pivot tables in the `XLSX` file

#### Presentation Editor

* Fixed an error when clicking in the working area after deleting all slides
  in the `ODP` file
* Fixed translation of the "Transitions" tab in Danish

#### Forms

* Fixed display of field names in Adobe Acrobat with the same name specified in Cyrillic
* Fixed display of text for the field with the Password format
* Fixed input of text in the form field if the page is rotated
* Fixed locking of the Format list when the Multiline option is enabled
  for the Text field

#### PDF Editor

* Fixed opening of the context menu after connection break
* Fixed adding comments to stamps
* Fixed applying the AutoFit option if the Scroll Long Text is not enabled

#### Convert

* Fixed crash when converting some `PPTX` files to `JPG` / `PNG` / `PDF`
* Fixed crash when converting the `XLSM` file to `XLSB` via x2t
* Fixed crash when converting the `PPTX` file to `PNG` via x2t
* Fixed crash when converting the `XLSM` file to `PNG` via x2t
* Fixed display of the “x” symbol after converting the `DOC` file to `DOCX`
* Fixed crash when converting the `DOCX` file to `JPG` / `PNG` / `PDF` via x2t
* Fixed crash when converting the `ODT` file to `DOCT` via x2t
* Fixed crash when converting the `ODS` file to `JPG` / `PNG` / `PDF` via x2t
* Fixed crash when converting the `ODS` file to `XLST` via x2t
* Fixed crash when converting a binary file containing an `SVG` image to `XLSX`
  via x2t
* Fixed crash when converting the `KEY` file to `PPTT` via x2t

## 9.0.3

### Fixes

#### All Editors

* The display of the cursor and text selection is now limited by the size
  of the object/shape
* Fixed some icons for Modern themes when the interface scale is higher than 200%
* Improved appearance of the autoshape Merge/Flip icons for the Modern themes
* Fixed the application freezes on the first launch during the template preview
  generation process
* Fixed the ability to paste code in the Macros window
* Fixed work of the Open existing file (Open Document) shortcut on the Home page
* Improved display of icons for Clouds connection on the main page of the application
* Changed the font for the Urdu Interface language
* Fixed the position of the editor version line in the About window
* Improved display of the main page of the application for Windows XP
* Fixed pausing when connecting to the portal if the debug window is open
* Fixed the Copyright line for editor files (Windows)

#### Document Editor

* Fixed stopping work of the editor when editing footer in some `DOCX` files
* Fixed errors during Compare/Combine/Text from file operations with files
  containing images
* Fixed a crash when restoring a placeholder with a list when deleting
  Content Control content
* Fixed significant increasing of the file size due to including CJK fonts when
  exporting to `PDF`
* Fixed auto-detection of the document language in the text with
  the Text Direction > RTL option

#### Spreadsheet Editor`

* Fixed stopping work of the editor when trying to reference a cell with a formula
* Fixed appearing the #NAME error in the final file when using a custom
  function and exporting to `PDF`
* Fixed a problem with saving custom function to a file
* Fixed an issue with autofitting row height when changing column width if Wrap Text
  is applied to a cell
* Fixed display of the Zoom option value in the bottom toolbar in RTL UI with
  the Sheet RTL option disabled
* Fixed the incorrect position of the percent sign in the status bar for
  Zoom with Chinese (Simplified)
* Fixed stopping work of the application when exporting a spreadsheet to `PDF`

#### Presentation Editor

* Fixed stopping work of the editor when applying some animations from
  the Emphasis Effects section to an image
* Fixed the editor crash when deleting slides sequentially from preview panel
* Fixed stopping work of the editor when copying all content on the slide in
  some `PPTX` files
* Fixed incorrect translations of tools in the Draw menu of the Presenter View window
* Fixed changing word order in the bidirectional text when opening some
  `PPTX` files in the application

#### Forms

* Fixed stopping work of the editor after applying the TextArt setting to
  the Signature field
* Fixed stopping work of the editor when restoring a file connection after
  a long period of inactivity
* Fixed cursor change for Content Control buttons
* Fixed missing the Clear Fields icons in the form viewing mode for the Modern themes

#### PDF Editor

* Fixed stopping work of the editor when performing Cut/Paste operations
  simultaneously on the thumbnail panel
* Fixed display of the text after breaking and restoring a session when working with
  some `PDF` files
* Fixed saving form field settings when there are no other changes in the editor
* Blocked the ability to change the contents of the document when the connection
  is lost
* Fixed an error when trying to copy page contents from the thumbnail panel
  for `XPS/DjVu` formats
* Blocked the ability to display of the form field titles in the embedded mode
* Fixed display of the form field highlight when undoing and redoing actions
* Fixed blocking the ability to enter text immediately after inserting a Text Comment
* Fixed an error that occurred in the application when quickly opening
  several documents one after another

#### Diagram

* Fixed display of the slide in the working area when opening some `VSTX` files

#### Convert

* Fixed crash when converting some `DOCX` files to an image
* Fixed crash when converting some `HWP` files to the binary format
* Fixed endless conversion of some `HWP` files to the binary format
* Fixed endless conversion of some `DOC` files to the binary format
* Fixed the appearance of an error when opening the result of converting
  some `HWP` files to `DOCX` in third-party editors
* Fixed crash when converting some `DOC` files to the binary format
* Fixed the appearance of an error when opening the result of converting
  some `XLS` files to `XLSX` in third-party editors
* Fixed crash when converting some `DOCX` files to the binary format
* Fixed the difference in display of autoshapes after converting
  some `VSDX` files to `PNG`

## 9.0.0

### New features

#### All Editors

* Redesigned interface of the main application window
* Added new interface themes: Modern Light and Modern Dark
* Added saving of the last selected languages in spellcheck lists
* Added Arabic spellcheck dictionary used in sixteen dialects
* Added AI-powered macro generation from descriptions and VBA-to-JavaScript conversion
* Added the interface translation into Urdu (ur-PK, Urdu (Pakistan))
* Added support for TextArt text settings inside chart labels
* Added support for drawing the Up/Down Bars chart elements
* Merged local and cloud template lists into a unified view
* The list of templates is now processed on the client side, not on the server
* The installed system languages are now displayed at the top of
  the text/document/dictionary list
* Added a contrast-reducing effect for control buttons in inactive windows
* Added the option to select a printer in the print preview menu
* The `Print using the system dialog` option has been added to the print
  preview menu
* The ability to configure format associations for modern Windows OS in the EXE package
  installation wizard has been unlocked

#### Document Editor

* Added correct display of previews for paragraph numbers for RTL
* Improved positioning and settings of TextArt for RTL
* Improved drawing of borders and fill for paragraphs with RTL direction
* Enabled accurate cursor navigation with arrow keys based on
  the paragraph's text direction
* Added the ability to display numbers using Hindi digits
* Added a setting in the File menu for selecting the preferred font size: Western/Chinese
  for the Chinese interface language (Chinese (Simplified))
* Added a Borders button to the Home toolbar to quickly set paragraph settings
* Added support for the `MD` format for reading

#### Spreadsheet Editor

* Added support for displaying bidirectional text
* Added the ability to select external data from another spreadsheet

#### Presentation Editor

* Added the ability to set the paragraph direction (Text Direction > RTL) on
  the toolbar and in the advanced settings
* Added the ability to view animations with text
* Added the "Preserve" option to the Slide Master context menu

#### Forms

* Changed the appearance of the Signature and Image fields: the placeholder and
  signature icon are now always displayed
* Improved user experience when filling in the Signature and Image fields
* Added a new "type": "signature" for the Signature field, used in the process
  of filling out forms

#### PDF Editor

* Added the ability to set RTL direction for text
* The Edit Text option is available in the Community Edition build
* Implemented a `PDF` form editor
* Added copying pages between `PDF` files

#### Diagrams

* Release of the first version of the Diagram Viewer with the ability to open
  `VSDX` files for viewing

#### Convert

* Added conversion of the `XLSB` format to the editor's internal format,
  allowing editing and saving in `XLSX` without preliminary conversion

## 8.3.3

### Fixes

#### All Editors

* Fixed an error that occurred when opening files on x86 packages under Windows

#### Document Editor

* Fixed calculation for an RTL paragraph
* Fixed the display of the Bullets / Numbering / Multilevel style thumbnails for
  an RTL paragraph
* Fixed the display of numbered lists (bullets) for an RTL paragraph
* Fixed the display of the date for Arabic in the Formats list of
  the "Date & time" window
* Replaced Latin commas with Arabic ones when using Arabic format in the
  "Date & time" window
* Fixed an issue with calculating position for an empty RTL template
* Fixed changing the Wrapping Style value when applying Merge shapes / Arrange >
  Group
* Enabled standard ligatures for Arabic text writing
* Fixed the display of Borders and Fill when rendering an RTL paragraph
* Fixed incorrect work when comparing files at the word level, where a word and
  a paragraph
  mark were deleted
* Fixed adding TextArt for a paragraph with RTL direction
* Fixed autonumbering for Indian numbers added via Unicode (U+0660 - U+0669)
* Fixed the ability to select a numbered list deleted in the review mode
* Fixed the display of words with tabulation according to the main direction of
  the text
* Fixed calculation of the non-printing tab stop character position and correct
  work with
  the tab stop marker on the horizontal ruler for an RTL paragraph
* Fixed an issue with the cursor placement in Arabic text for a paragraph with LTR
  direction
* Fixed incorrect display of French quotes « » (U+00AB and U+00BB ) for RTL text
* Fixed calculation of the tab stop position in some edge situations
* Fixed an issue with calculating the right edge for a paragraph with fill and border

#### Spreadsheet Editor

* Fixed stopping work of the editor when entering some formulas with circular references
* Fixed deleting a sheet when dragging it to another one in the Fast co-editing mode
* Fixed crash when opening a document created in the previous version of the application
* Fixed hanging of the editor when calculating some functions that work with an array

#### Presentation Editor

* Fixed stopping work of the editor when opening the numbered list panel
* Fixed an error when saving/opening the `PPTX` file with animation applied to several
  Lines objects
* Fixed an issue with maintaining direction for RTL text when opening some `PPT`
  files
* Fixed generating unique Shape name identifier for the Lines objects
* Fixed incorrect translations of tools in the Draw menu of the Presenter View window

#### PDF Editor

* Fixed an error when opening some `PDF` files containing fields to fill in
* Fixed the position of drawing the selection in a text comment for some `PDF` files
* Fixed the ability to change the stamp size in `PDF` files

#### Convert

* Fixed stopping work of the editor when converting some `PPTX` files to image formats
* Fixed crash when converting some `XLSX` files to `XLSB`
* Restored compatibility with third-party editors after converting some `XLSX` files
  to `XLSB` via binary format

## 8.3.2

### Fixes

#### All Editors

* Fixed changing the tab color of the file, opened from the DocSpace portal, after
  exiting Version History
* Fixed display of the Spelling language detection option on the settings page (Linux)

#### Document Editor

* Fixed crash when pasting content into a document in NoHistory mode
* Fixed stopping work of the editor when exiting the header/footer editing mode
  in some scenarios
* Fixed an error when processing comments and data when opening some `DOCX` files
* Fixed an issue with calculation of a float shape position in the header
* Fixed navigation using the Arrow Left / Arrow Right keys in Arabic text
* Fixed the cursor position when entering LTR text in a RTL paragraph
* Fixed calculation of the cursor position for the last line of a RTL paragraph
* Fixed the display of margins for a RTL paragraph
* Fixed alignment for a RTL paragraph in some edge cases
* Fixed the order of text wrapping ranges for RTL paragraphs
* Fixed the handle horizontal ruler for RTL paragraphs
* Fixed calculation of the first line indentation
* Fixed missing line breaks in equations when opening some `DOCX` files
* Fixed calculation of indent range start for RTL paragraphs
* Fixed an issue with parsing props in plugin method for adding a content control
* Fixed display of days of the week in the Date Picker Content Controls in
  the RTL UI mode
* Fixed display of arrows of the Increase / Decrease indent buttons in
  the RTL UI mode
* Fixed display of the Line Numbers button in the RTL UI mode

#### Spreadsheet Editor

* Fixed stopping work of the editor when inserting a new row if several other rows
  are selected in the `XLSX`file
* Fixed stopping work of the editor when applying changes to the document after
  inserting a hyperlink to a new worksheet
* Fixed crash of the editor when entering some variations of the `IF` formula
* Fixed missing chart when opening some `ODS` files
* Fixed an error that occurred in third-party editors when opening some exported
  `XLSX` files with external links
* Fixed display of the WMF images when opening some `ODS` files
* Fixed copying/pasting the Locked Cell property in the Protect Sheet mode
* Fixed an error that occurred when opening some `XLSX` files for viewing

#### Presentation Editor

* Fixed an error that occurred in third-party editors when opening some exported
  `PPTX` files
* Fixed using the Merge shapes option in Fast co-editing mode when opening some
  `PPTX` files
* Fixed work of the Eraser Screen option in the Presenter window
* Fixed highlighting of the active color in the Ink color menu of the Draw tool in
  the Presenter window
* Fixed display of the Ink color menu of the Draw tool for the window boundary values
  in the Presenter window

#### PDF Editor

* Fixed stopping work of the editor when clicking on the background area of the document
  when opening some `PDF` files

#### PDF Form

* Fixed an issue with clearing forms related to the specified role
* Fixed an issue with using the Next/Prev buttons to navigate only to forms
  associated with the role (If the role is specified)
* Fixed changing roles order

#### Convert

* Fixed stopping the process of converting some `PAGES` files to `PNG`
* Fixed stopping the process of converting some `HTM` and `HTML` files to
  the binary format
* Fixed stopping the process of converting some `HWPX` files to the binary format
* Fixed stopping the process of converting some `POT` files to `PPTT`
* Fixed stopping the process of converting some `PPTX` files to `PPTT`
* Fixed stopping the process of converting some `PDF` files
* Fixed stopping the process of converting some `DOCX` files to most formats
* Fixed stopping the process of converting some `XLS` files to `XLSB`
* Fixed stopping the process of converting some `ODS` files to `XLSB`

## 8.3.1

### New features

#### PDF Editor

* Added the ability to move pages in `PDF` files

### Fixes

#### All Editors

* Fixed the “Segmentation fault (Core dumped)” error when launching or closing
  the application (Linux)
* Fixed transferring focus to a document when opening it via the “Open with”
  menu (Windows)
* Fixed missing translations of some interface elements after changing the application
  language before restarting it
* Fixed kDrive unavailability after connecting the integrator in the application
* Fixed the ability to choose the application for opening `HWPX` files (macOS)
* Fixed display of the application icon when calling “Open with” from third-party
  applications (Windows)

#### Document Editor

* Fixed stopping work of the editor when pasting a large amount of copied data
* Fixed crash after entering the minus sign after the equation
* Fixed crash after entering a character before the division sign
* Fixed stopping work of the editor when building some `DOCX` files where the table
  of contents was updated
* Fixed an issue with undone changes when turning off and on the “Show changes from
  other users” option in the live viewer
* Fixed crash of the editor when pasting text in the Track Changes mode in
  some `DOCX` files
* Fixed stopping work of the editor when removing a paragraph in the Track Changes
  mode in some `DOCX` files
* Fixed reset of the Text direction > RTL option when placing the cursor in a new
  paragraph using Double click
* Fixed incorrect display of characters when entering text in RTL before saving
  the document
* Fixed replacing the less than sign to the greater than sign when opening a document
  with RTL contents
* Fixed the movement of picture content control with track handler
* Fixed selecting table cells after removing a comment added to the cells
* Fixed display of Content Controls frames nested within another one if the cursor
  is positioned in one of the nested ones
* Fixed the calculation of line breaks in the East-Asian text
* Fixed changing text alignment when opening some `DOCX` files
* Fixed line break position when there is an inline math equation when opening
  some `DOCX` files

#### Spreadsheet Editor

* Fixed stopping work of the editor when entering data in some `XLSX` files
* Fixed crash of the editor after redoing the sheet movement
* Fixed stopping work of the editor after trying to select a value in a cell in
  some `XLSX` files
* Fixed incorrect recalculation of the `TAKE` function in some formulas
* Fixed loss of a hyperlink in the resulting workbook when using the `IMPORTRANGE`
  formula
* Fixed the #NAME error when recalculating the `IF` function in some `XLSX` files
* Fixed the imaginary ability to continue editing after connection break
* Fixed the #NAME error after adding an external link to a named range
* Fixed work of the Scale with document options for headers and footers when printing
  if the document scale is set to Fit All Columns on One Page
* Fixed appearing the warning after entering a formula via the Insert Function window
* Fixed activation of the Undo button after an incorrect attempt to enter a formula
* Fixed the “Invalid regular expression” error when creating Calculates Items in
  some `XLSX` files
* Fixed the “There are one or more circular references where a formula refers”
  error when opening some `XLSX` files
* Fixed errors in formula calculations when opening some `XLS` files
* Fixed saving the Freeze Panes position after reloading the `XLSX` document
* Fixed filling of filtered/hidden data in cells in the view mode (Sheet View)
* Fixed appearing the empty row after moving between two others
* Fixed the ability to scroll the sheet when filling cells with data on HiDPI monitors
* Fixed work of horizontal sheet scrolling with `Shift` + `Mouse Wheel` on macOS
* Fixed loss of a link to named ranges that refer to external files

#### Presentation Editor

* Fixed crash of the editor when opening some `PPSX` files
* Fixed stopping work of the editor when exporting some `PPTX` files to `PDF`
* Fixed data loss when copying a placeholder with a slide number to other slides
* Fixed the ability to exit the Slideshow mode using `Esc` after drawing
* Fixed display of a new theme name after applying the Rename Master option without
  reloading the editor page
* Fixed an issue with table display when exporting some `PPTX` files to `ODP`
* Fixed display of the first characters of a word when using the Morph transition
  with the Words / Letters parameter
* Fixed changing the Flip parameter for images after exporting some
  `PPTX` files to `ODF`
* Fixed loss of digital signature after drawing in the Slideshow mode

#### Forms

* Fixed conversion of a form file to a regular `PDF` file when exporting
* Fixed display of the Required field frame for a nested field in the Complex field

#### PDF Editor

* Fixed stopping work of the editor when inserting a stamp if the cursor is positioned
  in a text comment
* Fixed crash when undoing adding a Text Comment in some `PDF` files
* Fixed stopping work when clicking Edit Text in some `PDF` files
* Fixed crash when clicking in Text Callout
* Fixed the ability to save the `PDF` file if the cursor is positioned in
  the Text Comment window
* Fixed data loss when opening some `PDF` files created in the ItextSharp library
* Fixed data loss after copying contents of some `PDF` files and pasting the contents
  into the Document Editor
* Fixed adding a stamp outside the page after rotating it
* Fixed saving annotations in `PDF` files opened from the portal

#### Convert

* Fixed an issue that caused an error when opening the result of converting some
  `XLS` files to `XLSX` in third-party editors
* Fixed appearing a table in the header when converting some `ODT` files to `DOCX`
* Fixed losing graphic objects when opening a file in third-party editors after
  converting some `DOCX` files to `ODT`
* Fixed losing text in autoshapes when converting some `ODT` files to `DOCX`
* Fixed offset of multilevel list items when opening some `ODT` files
* Fixed changing the fill when converting some `ODP` files to `PPTX`
* Fixed changing the text style when converting some `ODT` files to `DOCX`
* Fixed changing the indents of table of contents numbering when converting
  some `ODT` files to `DOCX`
* Fixed applying the footnote property to the text following it when converting
  some `ODT` files to `DOCX`
* Fixed removal of headings numbering when converting some `ODT` files to `DOCX`
* Fixed losing an image when converting some `ODT` files to `DOCX`
* Fixed changing the appearance of an arrow when converting some `DOCX`
  files to `PDF`
* Fixed display of images when opening some `ODS` files
* Fixed missing images when opening some `Pages` files
* Fixed changing the font size when converting some `ODT` files to `DOCX`

## 8.3.0

### New features

#### All Editors

* Added support for logical operations on shapes (unite, combine, fragment,
  intersect, subtract)
* Added the `Opacity` option for images
* Added the ability to reset Crop for images in the right panel and context menu
* Added the interface translation into `Albanian` (sq-AL, Albanian (Albania))
* Added new languages to the list of exceptions for text `AutoCorrect`
* Blocking dialogues that require the editor restart are replaced with notifications
* Connection status notifications are moved from the status bar
  to the top of the editor
* The `RTL Interface` option is hidden in the settings and automatically
  applied when selecting the corresponding language from the list
* Added the context menu for documents in tabs and separate windows (Windows, Linux)

#### Document Editor

* Implemented support for `customXml` and `dataBinding`, when the content of
  the content control is bound to an element in a custom xml
* When editing protected documents, the tools available for the selected
  part are activated
* Added the ability to change the main direction of the paragraph
* Add the support of the `HWP` and `HWPX` formats for opening in the editors
* Added support for opening the `Pages` (.pages) file format
* Added a setting for character-by-character comparing and merging documents
* Implemented the ability to edit the complex field instruction in
  the context of the editor itself

#### Spreadsheet Editor

* Added support for opening the `Numbers` (.numbers) file format
* Added support for `Calculated items` for Pivot tables
* Updated the appearance of the function wizard and argument descriptions
* Added the weekdays/month/years options when autofilling cells
* In the Advanced Settings, added the `Default sheet direction` option when
  creating a new sheet
* In the External links window, added the option to automatically update
  external links
* Added the feature to automatically detect a separator when opening CSV files
* Added the ability to undo basic actions when co-editing
* Added the `Show horizontal/vertical scroll bar` options to the Advanced Settings

#### Presentation Editor

* Added support for opening the `Keynote` (.key) file format
* The Themes, Colors and Slide size tools are moved from the Home panel to
  the new `Design` tab
* Added the `Rename Master/Layout` options to the slide context menu of
  the Slide Master mode
* Added the `Hand/Select` buttons for switching the cursor type in
  the Slideshow mode
* Added the `Start slideshow from the beginning` button to the Quick Access toolbar
* Added the ability to draw on slides in the Slideshow/Presenter View modes

#### Forms

* Increased the default size of the fixed text field
* Changed logic for calculating the top indent for multi-line text fields
  with small height

#### PDF Editor

* Added support for Stamp annotations
* Improved processing of images cropped using shapes
* Added support for gradients
* Improved text recognition
* Added the function to undo actions in the co-editing mode
* Added the ability to select several pages on the thumbnail panel using
  Ctrl/Shift for group actions
* Added the `Opacity` option for Highlight/Strikeout/Underline annotations
* Added a quick panel to change color, add a comment or delete
  the Highlight/Strikeout/Underline annotation

## 8.2.2

### Fixes

#### All Editors

* Fixed displaying some chart types when opening the `DOCX` or `PPTX` documents
* Fixed availability of buttons on the right panel when the zoom is higher than 200%
* Fixed application launch on macOS Big Sur with the Apple Silicone architecture
* Fixed crash of the editor when detaching a tab with a document, opened from
  the cloud portal, into a separate window
* Fixed the ability to return to the current document from the version history or
  show the file if a new version was build on the portal DocSpace/Workspace

#### Document Editor

* Fixed stopping work of the editor when working with the Text box in the Header
  if it contains the page number
* Fixed slow scrolling of documents if the document extends the visible area
* Fixed stopping work of the editor when comparing some `DOCX` documents
* Fixed text selection when clicking on a paragraph with Justified alignment

#### Spreadsheet Editor

* Fixed stopping work of the editor when deleting a formula from a cell in
  some `XLSX` files
* Fixed disappearing formulas when opening some `XLSX` files
* Fixed the ability to scroll a sheet horizontally using `Shift` + `Mouse wheel`
* Fixed stopping work of the editor when merging all cells on a sheet
* Fixed loss of graphic objects rendering after rotating them in the Sheet
  Right-to-left mode
* Fixed missing the Multi-Select/Clear Filter of Slicer buttons after scrolling
  horizontally or vertically

#### PDF Editor

* Fixed stopping work of the editor when adding a matrix in a math equation
* Fixed the short-term absence of an image added by one of the users in co-editing
* Fixed incorrect selection of paragraphs/columns in the Select tool mode when
  opening `XPS`/`OXPS`/`PDF` files

#### Forms

* Fixed the status of unsaved changes presence when clicking Complete & Submit
  quickly during filling in a form in DocSpace

## 8.2.1

### Fixes

#### All Editors

* Fixed appearance of an extra argument when switching from a linear equation
  to a professional one
* Fixed navigation via menu instead of moving around text when using the Alt key
  and keyboard arrows
* Fixed inconsistency in the appearance of labels as compared to other editors when
  opening some documents with charts
* Fixed the ability to add some `TIF`/`TIFF` images to documents
* Fixed switching to an incorrect directory when selecting the Open file location
  option for an unsaved template
* Fixed an incorrect format when exporting a document to an image if the application
  is connected to DocSpace
* Fixed an incorrect format when repeated exporting a document from the portal
  if it was previously exported to an image
* Fixed a problem with parallel installation of `EXE`/`MSI` x86 packages on a 64-bit
  system (Windows)
* Fixed switching the application to the RTL interface
* Fixed installing the application with the English (United Kingdom) localization
  instead of English (United States) (macOS Intel Chip)
* Fixed repeated switching of the application theme to the system one (macOS)
* Fixed inconsistency in displaying mathematical equations to the Dark document
  mode (macOS)
* Fixed inconsistency between scroll bar styles in the Local templates section and
  the selected application theme
* Fixed inconsistency in the Document Info page styles on Windows XP

#### Document Editor

* Fixed an issue with calculating spacing before for a paragraph in block-level sdt
* Fixed an issue with cell selection after removing table rows
* Fixed calculating footnotes in the extreme case when there is no space even
  for 1 line
* Fixed an issue with the exact row height support when opening `DOCX` files
* Fixed the input window overlay on text in the Japanese (Microsoft IME) layout
* Fixed inconsistency in displaying numbered lists as compared to other editors
  when opening some `DOCX` documents
* Fixed appearance of a frame around the paragraph inserted from other sources
* Fixed the presence of artifacts when applying strikethrough or double
  strikethrough in a formula
* Fixed calculation of a math equation that was split into multiple lines
* Fixed text offset in autoshapes when opening some `DOCX` files
* Fixed table offset in header when opening some `DOCX` files
* Fixed text offset when opening some `DOCX` files
* Fixed saving some `SVG` images when exporting `DOCX` to `PDF`
* Fixed removing a section break after converting some `RTF` files to `DOCX`
* Fixed removing the Title and Tag properties when moving the Content Control
  that contains an image
* Fixed losing the Drop-down list that was added and modified in the Reviewing mode
* Fixed duplicating an input field when moving the Content Control using the mouse
* Fixed shifting focus from the Check Box to other elements after changing
  its state in some `DOCX` documents
* Fixed losing the OLE object contents when exporting some `DOCX` files to `HTML`

#### Spreadsheet Editor

* Fixed correct work of data validation specified with the `LEFT` formula
* Fixed consideration of the time zone when inserting a date using `Ctrl` + `;`
* Fixed stopping work of the editor when copying the cell, containing
  a link to an external file
* Fixed stopping work of the editor when changing the column width using a stylus
* Fixed long opening of some `XLSX` files which causes stopping work of the editor
* Fixed displaying autoshapes containing a macro mechanism
* Fixed losing changes when using special paste after building some `XLSX` files
* Fixed the value type error when recalculating the `IF` function in some
  `XLSX` files
* Fixed appearance of extra pages when previewing or printing some `XLSX` files
* Fixed appearance of borders after inserting cells copied from third-party applications
* Fixed appearance of an extra warning when editing a link to an external data source
* Fixed selecting fractional numbers using Goal Seek
* Fixed incorrect rounding when using the `ROUNDUP` function
* Fixed creating data array as a result of calculating the `VLOOKUP` function
  if the argument is not an array
* Fixed the rendering artifacts for some cases when scrolling the content of
  the sheet
* Fixed the dependence of the scroll step on the system scale
* Fixed displaying the drop-down list button
* Fixed the ability to apply the AutoFilter to an imported range
* Fixed the ability to use the space in a name of a protected range
* Fixed jumps when scrolling a sheet using selection with the `Shift` key and
  keyboard arrows
* Fixed the ability to choose cells after scrolling an area frozen with
  the Freeze Panes option if there are other cells below them
* Fixed the position of the comment window when expanding the panel with them
* Fixed overlapping the cell content by a comment in the Sheet Right-to-left mode
* Fixed layering of line number when scrolling a sheet in the Sheet
  Right-to-left mode
* Fixed duplicating the comment marker in the Sheet Right-to-left mode
* Fixed shifting of column guides when resizing them in the Sheet Right-to-left mode
* Fixed shifting of graphic objects when opening the toolbar in the Sheet
  Right-to-left mode
* Fixed shifting of the equation field when entering values in the Sheet
  Right-to-left mode
* Fixed highlighting of an added equation after after restarting the editor
* Fixed displaying the equation auxiliary menu when switching to the Sheet
  Right-to-left mode
* Fixed displaying the comment after activating the Sheet Right-to-left mode
* Fixed shifting of conditional formatting icons after enabling the Sheet
  Right-to-left mode
* Fixed missing graphic objects in some `XLSX` files on horizontal scrolling
  in the Sheet Right-to-left mode
* Fixed moving graphic objects after their rotation in the Sheet Right-to-left mode
* Fixed the displayed number of rows or columns exceeding specification limits
* Fixed inconsistency between the style of row and column headers and the Gray
  application theme

#### Presentation Editor

* Fixed missing a chart when opening some `PPTX` files
* Fixed inline check and numbering bullet check in presentation mode for math equations
* Fixed the watermark position when using protection in the DocSpace room
* Fixed missing graphic elements in the presenter mode when demonstrating some
  `PPTX` files
* Fixed changing the color scheme when opening some `PPTX` files
* Fixed the ability to apply columns for a group of SmartArt objects
* Fixed applying object formatting performed on a parent slide in
  the Slide Master mode

#### Forms

* Fixed the ability to delete the field with the Lock property if
  the Fixed size setting is enabled
* Fixed the absence of the ability to submit a completed form if it contains
  the Date & Time field with the Required property
* Fixed the work of composite input in fields with the Comb of characters property
* Fixed the ability to insert an image from storage or URL to the form field
* Fixed the absence of the ability to go to the Signature field using
  the toolbar buttons
* Fixed the ability to put the cursor to the same paragraph after creating
  an Inline Text Field
* Fixed moving a form field located in a table after activating the Fixed size
  field property
* Fixed the size of the Signature field track when switching from the Edit to
  View mode and vice versa
* Fixed stopping navigation through fields using the Previous/Next Field buttons
  in some forms

#### PDF Editor

* Reworked loading of fonts required for page rendering due to page
  hang out in collaborative mode
* Fixed stopping work of the editor when printing some `PDF` files
* Fixed stopping work of the editor when opening some `PDF` files
* Fixed stopping work of the editor after receiving an autoshape with text in co-editing
* Fixed the issue with different text shaping in collaboration mode
* Fixed different appearance of documents after transferring an image in co-editing
* Fixed the appearance of a deleted page after re-saving some `PDF` files
* Fixed shifting of a table when adding rows using Tab
* Fixed applying fill when creating some formulas
* Fixed displaying styles of some formulas in co-editing
* Fixed clearing all elements when erasing one of them with the Erase tool
* Fixed missing Text call out after the file formation
* Fixed losing a comment in co-editing if another user replied to it
* Fixed the distortion of the bulleted list after editing some `PDF` files
* Fixed missing notifications about inactivity when working with `PDF` files for
  a long time
* Fixed recording of checkbox state changes in `PDF` files
* Fixed losing an autoshape shadow when opening some `PDF` files
* Fixed changing the color of some images after inserting them and saving the
  `PDF` file
* Fixed changing the color of hieroglyphs when exporting some `PDF` files to images
* Fixed rotation of the modified page content after saving some `PDF` files
* Fixed missing added changes on preview or after printing some `PDF` files
  from the portal
* Fixed incorrect selector behavior when selecting lines in some `PDF` files
* Fixed the ability to enter text after pasting from the clipboard
* Fixed the appearance of a warning when pasting text via the Paste button on
  the toolbar
* Fixed missing contents on the preview of the added page when editing some
  `PDF` files

#### Convert

* Fixed the appearance of an error when opening the result of converting
  `PDF` to `DOCX` in third-party editors
* Fixed stopping work of the editor after opening the result of converting some
  `XLSX` to `XLSB`
* Fixed endless conversion of some `ODP` files to `PPTX`
* Fixed the Segmentation fault error during the conversion of some `ODP`
  files to `OTP`
* Fixed the Segmentation fault error during the conversion of some `DOCX` files to
  `HTML`/`DJVU`/`EPUB`
* Fixed crash when converting some `DOCX` files to `HTML`/`DJVU`/`EPUB` or
  image file formats
* Fixed an error when converting some `XLS` to `XLSX`
* Fixed the appearance of an error when opening the result of converting `XPS` to
  `DOCX` in third-party editors
* Fixed the appearance of an error when opening the result of converting `ODP`/`OTP`/`FODT`
  to `PPTX` in third-party editors
* Fixed the appearance of an error when opening the result of converting `ODT` to
  `DOCX` in third-party editors
* Fixed data loss in a table when converting `DOCX` to `RTF`
* Fixed layering of hieroglyphs in the `EMF` images when opening some `XLSX` files
* Fixed document structure corruption when opening some `EPUB` documents
* Fixed cropping the `EMF` images after converting some `DOCX` files to an image
* Fixed writing the formula calculation result when exporting `XLSX` to `CSV`
* Fixed considering the availability of the VBA macros when converting
  the `XLSB` files
* Fixed corruption of links to sheets containing non-Latin characters after
  exporting to the `ODS` format

## 8.2.0

### New features

#### All Editors

* Optimization of script loading to speed up opening all editors
* Own rendering of some SmartArt objects instead of recorded images in the file
* Updated dictionaries for Spellcheck and Hyphenation
* Support for new types of charts for opening: Histogram, Waterfall, and Funnel
* Improved display of Chart labels for Date axes, Values, and Categories
* Improved touch screen support in the full version of editors
* A gray theme has been added to the settings page
* Menu items in the File menu have been regrouped and icons have been added
* Theme and toolbar settings are moved to a separate Appearance category in
  the File menu - Advanced Settings
* Added the Tab style setting - view of tabs (Fill or Line) in
  the File menu - Advanced Settings
* Added the Use toolbar color as tabs background setting
* Ability to add custom fields to the file information
* Ability to view/add/edit custom fields without pressing the Apply button
* Reorganized fields with file information in the File menu - Info
* Improved work with the Lists of languages - the name of the language and region
  is now duplicated in English
* Implemented search in the Language list by name and in the target
  language, as well as in English
* The installation path selection page is disabled for security reasons;
  forced display of the page is possible using the `/enabledirpage` key (EXE package)
* Added support for local templates; currently restricted to creating
  documents from preinstalled templates only
* Added the application translation into English (Great Britain, en-GB)
* Updated icons of formats in the Create New and Recent files list
* A hint in English has been added to the Interface language list on
  the settings page

#### Document Editor

* Support for old CheckBox types
* Added the ability to Insert the contents of a third-party document
* New numbered list presets for Arabic interface
* Added the highlight of deleted text in the selected file version
* Ability to add and edit complex fields using field instructions

#### Spreadsheet Editor

* Improved support for smooth scroll
* Support for iterative calculations
* Added the ability to switch the direction of cell placement
* Added a button for setting the number format with separators to the toolbar
* Ability to display pages in real scale in the Print preview window
* The Pivot Table toolbar tab is only displayed when using the pivot table,
  and is otherwise hidden
* The Pivot Table settings right panel now unfolds when adding a new Pivot Table
* Added the ability to display trendlines (Equation on chart) to
  the Chart - Advanced Settings
* Added preview window when opening local `CSV` files

#### Presentation Editor

* Acceleration of opening files due to rendering the slide before loading of images
* Implemented a more visual way of selecting animation from the extended list
* Added the `Random` transition

#### Forms

* Added a Signature field with the ability to upload a prepared image

#### PDF Editor

* Added ability to save `PDF` files to the storage
* Added correct processing of cropped/combined shapes when opening files
* Added Gradient support
* Improved text recognition

### Fixes

#### Security

* Fixed the XSS injection in the Tooltip of the Animation Pane
* Fixed the vulnerabilities in the `FormattedDiskPagePAPX`,
  `SectionPropertiesMapping`, `FormattedDiskPageCHPX`, and `XORCrypt` functions leading
  to Heap Buffer Overflow when converting to the `DOC` format
* Fixed the vulnerabilities in the `ECMADecryptor`, and `DirTree` functions
  leading to Buffer over-read when converting to the `DOC` format
* Fixed the vulnerability in the Update Service leading to Directory
  Traversal Escalation of Privilege
* Fixed the vulnerabilities in the `findNextBorderPixel` and `pixFewColorsOctcubeQuantMixed`
  functions, leading to Heap-buffer overflow (CVE-2020-36278, CVE-2020-36281)

## 8.1.1

### New features

#### All Editors

* In the image upload filters, the `TIFF` format is added

### Fixes

#### All Editors

* Fixed saving the selected theme after removing the application with data
  cleaning and a new installation (Linux)
* Fixed crash of the application when launching, if reconnection via RDP occurs (Windows)
* Fixed mixed up icons of shortcuts for creating a Document/Spreadsheet in
  the Start menu (MSI package) [#1627](https://github.com/ONLYOFFICE/DesktopEditors/issues/1627)
* Added an item for creating a new `PDF` form to the application context menu (Linux)
* Fixed missing Image button in the SmartArt objects of the Picture type
* Fixed work of the `highlight-toolbar-tab-underline` parameter in the custom themes

#### Document Editor

* Active header and footer editing mode is no longer taken into consideration
  in the print preview [#1623](https://github.com/ONLYOFFICE/DesktopEditors/issues/1623)
* Fixed crash when applying an autocorrect command in an expression
* Fixed crash when copying or cutting an image pasted from the clipboard
* Fixed crash when pasting a copied list using Keep text only
* Fixed crash when moving autoshape
* Fixed crash in TextShaper when using composite input
* Fixed scroll to target when updating the position of a view port in
  collaborative editing [#2428](https://github.com/ONLYOFFICE/DocumentServer/issues/2428)
* Added the ability to prevent scrolling to the current position when
  performing any action
* Fixed review types for added paragraphs
* Fixed missing the current change in review when receiving spellcheck variants
* Fixed the recalculation of the document when changing the autohyphenation option
* Fixed spaces when converting table to text
* Fixed an issue with collecting related levels for the current numbering level
* Added table to track revisions check when adding new table or new row to the table
* Fixed an issue with simple text paste when track revisions is turned on
* Fixed freeze when moving through review changes
* Implemented display/accept/reject for review change of a table cell
* Fixed an issue with accepting/rejecting review changes inside
  a block-level sdt [#2669](https://github.com/ONLYOFFICE/DocumentServer/issues/2669)
* Fixed an issue with recalculating table
* Fixed clearing table cells before moving them
* Fixed cursor moving down when selected table cells
* Fixed display of images when opening some `DOCX` files
* Fixed an issue with reading numbering properties in styles and refactor
  using `AscWord.NumPr` class
* Fixed clearing the text properties for an inline-level sdt and merge
  method for `TextPr`
* Fixed incorrect display of autoshape shadow transparency when the `No Fill`
  option is activated
* Fixed display of non-printing characters when opening some `DOCX` files in
  the viewing mode

#### Spreadsheet Editor

* Fixed crash in TextShaper after replacing the entered text in the autoshape
* Fixed crash for some usages of the `IMPORTRANGE` formula
* Fixed incorrect formula conversion when using a link to a file
* Fixed crash when opening some `XLSX` files [#2782](https://github.com/ONLYOFFICE/DocumentServer/issues/2782)
* Fixed inserting an empty column after moving a column with data [#2499](https://github.com/ONLYOFFICE/DocumentServer/issues/2499)
* Fixed changing line height after applying Merge and Wrap Text, if the text
  extends the cell boundaries
* Colors of row and column headers when hovering the cursor now correspond
  to color schemes
* Fixed formula calculation if there is an intersection with a formatted table [#1558](https://github.com/ONLYOFFICE/DesktopEditors/issues/1558)
* Fixed formula calculation if they contain named ranges
* Fixed creating named ranges in languages with ligatures
* Fixed applying a number format when calculating a formula in the total
  row of a formatted table
* Fixed display of shadow of objects after scrolling a sheet
* Fixed updating of the `IMPORTRANGE` formula arguments after updating external links

#### Presentation Editor

* Fixed crash after applying Reset slide in certain `PPTX` files
* Fixed crash after copying a slide in the Normal mode and pasting in
  the Slide Master mode
* Fixed crash when opening the Notes and handouts insertion menu
* Fixed the issue with weak characters in RTL at the end of the line
* Fixed presence of the Insert image from file / Insert image from URL buttons
  for SmartArt objects of the Picture type in the Master Slide mode
* Fixed the issue: formatting on layouts in the Add Slides button is displayed after
  the changes are made again in the Slide Master mode
* Fixed display of the name when inserting a Table placeholder
* Fixed applying a theme to the added slide
* Fixed display of a comment when switching to the Slide Master mode
* Fixed the size of placeholders on layouts after removing placeholders on the parent
  layout and applying Duplicate Slide Master
* Fixed work of the Play/Pause buttons in the viewing window in the Slideshow mode
* Fixed layering of objects when they are grouped when opening
  some `PPTX` files [#2573](https://github.com/ONLYOFFICE/DocumentServer/issues/2573)
* Fixed work of internal hyperlinks when using the Next Slide parameters
* Fixed work of `Enter` / `Space` / `Arrow Right` / `Arrow Left` keys in
  the Slideshow mode
* Fixed reset of object selection after copying using Drag-and-drop
* Fixed display of shadow in the Slideshow mode
* Fixed duplicating Slide Master when moving it using Drag-and-drop in
  the `Slides` tab
* Fixed display of text formatting applied on the parent layout
* Fixed incorrect date indication in Header and Footer
* Fixed applying Background theme after creating a custom theme via `Slide`
  settings and using the Apply to All Slides option
* Fixed display of custom theme layout when opening some `PPTX` files
* Fixed marker overlapping when moving it along the Animation Pane timeline

#### Forms

* Fixed creating a new form via the File menu on macOS
* Fixed crash when filling in fields in some forms [#2768](https://github.com/ONLYOFFICE/DocumentServer/issues/2768)
* Prevent a checkbox from toggling when moving it
* Fixed the conversion of a fixed form to an inline
* Improved finding anchor position around inline forms
* Fixed the ability to change data in fields when submitting the form

#### PDF Editor

* Fixed printing `PDF` files from a cloud provider
* Changed the default tool from Hand to Selection
* Added the ability to disable the mini panel when selecting text in Advanced Settings
* Fixed crash when opening some `PDF` files
* Fixed crash after several deletions of pages and insertion of a graphic element
* Fixed crash when removing table rows when editing some `PDF` files
* Fixed stopping work of the editor after exiting without saving changes
* Fixed crash when moving around a table using `Tab`
* Fixed crash when opening Page Thumbnails in some `PDF` files
* Fixed highlighting of hyperlinks when opening `PDF` files
* Fixed work of composite input in comments
* Fixed filling with color instead of image when opening some `PDF` files
* Fixed work of Undo after changing the text orientation in the `PDF` file
* Fixed transparency of a Watermark when opening some `PDF` files
* Fixed offset of the Select toolbar when selecting words in some `PDF` files
* Fixed text content loss when opening some `PDF` files
* Fixed the Text box content loss after exporting the `PDF` file
* Fixed saving objects located after a link

#### Convert

* Fixed crash when converting some `XLS` files to `XLSB`
* Fixed crash when exporting `DOCX` documents, containing autoshapes, to `HTML`
* Fixed crash when opening some `DOC` and `DOCX` files
* Fixed crash when converting some `XLSM` files to `XLSB`
* Fixed stopping work of the editor when opening some `XLSX` files,
  containing EMF images
* Fixed compliance with the `PDF/A` format after exporting a `DOCX` document
* Fixed an error when opening in third-party editors the `XLSX` file obtained
  when converting `XLSB`
* Fixed text loss in `SVG` images after exporting the `DOCX` document
  to a different format
* Fixed display of presentation theme after exporting some `PPTX` to `PDF/A`
* Fixed the "Decimal" and "Use 1000 separator" options loss
  when exporting `XLSX` to `ODS` [#821](https://github.com/ONLYOFFICE/DesktopEditors/issues/821)

## 8.1.0

### New Features

* Switching to the creating forms in the `PDF` format
* Added the ability to disable the `Connect to cloud` page via
  the `--lock-portals` key
* Added a window to restart the application if the settings marked with
  the asterisk are applied (Windows, Linux)
* Added the `Use graphics acceleration` option to the application settings
* Added the progress of unpacking downloaded update to the `About` page (Windows)
* Added the ability to open a file by specifying its name in the terminal (Linux)
* Updated images for the error pages
* Added the translation into Serbian (sr-Latn-RS, Serbian (Latin, Serbia and Montenegro))
* Added a button to select a local file in the hyperlink insertion dialog window
* Changes in program interface: manageable functional buttons, Replace button is
  now on the Home tab, Copy style, Clear style, Select all
* Autoshape shadowing settings
* Updated the set of color themes available in editors
* Added internal help in Portuguese (pt-BR)
* Added Arabic to all regional settings
* Added a title and a button to close the panel to the `Chat` panel

#### Document Editor

* New button on the top toolbar for changing document editing mode: `Editing`,
  `Reviewing`, `Viewing`
* Added tooltips for new or updated functionality (displayed when loading the
  editor or when switching to the corresponding tab)
* Implemented the ability to set the format for page numbering
* Added support for the page color
* Updated built-in paragraph styles
* New items in the indents menu for opening the right panel and managing paragraph
  indents, the ability to manage paragraph indents via the top toolbar
* Color theme button is now on the Layout tab
* Mail merge button is now on the Collaboration tab
* Line spacing options updated
* Improved work of the algorithm for displaying numbers and punctuation in
  Arabic text for the Neutral and Weak classes
* Improved fitting for paragraphs with main `RTL` direction

#### Spreadsheet Editor

* New languages added: ligature support
* Selected cells are highlighted on their respective row/column numbers
* New functions: `GETPIVOTDATA`, `IMPORTRANGE`
* New function category: Custom based on jsdoc
* Version history update: edited cells are highlighted
* Users get custom protected range cells viewing rights
* Implemented the ability to copy/move sheets between opened books
* Changed the appearance of the sheet list in the embedded viewer in accordance
  with the styles of the main spreadsheet editor

#### Presentation Editor

* New slide settings on the right panel: show background graphics, reset background
  to the theme background, apply settings to all slides
* Added `Animation` pane
* Added a mode for editing master slides and templates
* Updated the player interface for playing audio/video files (Windows and Linux)

#### Forms

* When adding a fixed form, now it is inserted without wrapping in front of the text
* The color of the  Picture placeholder corresponds to the color of the role
  for this form
* The thickness of the frame for required fields is now 2 px with any zoom
* Added a button to switch to the editing mode (similar to the button in
  the editor header) for forms opened in the View or Fill forms mode

#### PDF Editor

* Added buttons for switching editing/viewing (annotations) modes to
  the toolbar and the editor header
* Added tooltips for new or updated functionality (displayed when loading
  the editor or when switching to the corresponding tab)
* In the Edit mode, it's possible to add various objects (using the `Home`
  and `Insert` tabs) and configure them using the right panel and context menu
* Added the ability to add, delete or rotate pages using the context
  menu and the toolbar
* Added a mini toolbar for adding annotations when selecting text

### Fixes

#### Security

* Fixed vulnerabilities in the PtgName::assemble, PtgNameX::assemble,
  PtgParen::assemble, PtgRef3d::assemble, PtgList::assemble and
  PtgArea3d::assemble methods which cause crash when converting `XLS` to `XLSX`
* Fixed the vulnerability in the `CDataStream::ReadEmrTextBase` method which causes
  crash when converting `ODP` to `PDF`
* Fixed the vulnerability in the `GlobalsSubstream::UpdateDefineNames` method which
  causes crash when converting `XLS` to `XLSX`
* Fixed the vulnerability in the `WorkBookStream::UpdateXti`, `WorkBookStream::UpdateXti`,
  methods which causes crash when converting `XLS` to `XLSX`
* Fixed Heap Buffer Overflow when converting `EPUB` to `PDF`
* Fixed the vulnerability in the `CPPTUserInfo::LoadExternal` method which allows
  writing a file to a folder with restricted access when converting `PPT` to `PPTX`
* Fixed vulnerabilities which allow reading data from a third-party file when
  converting `OOXML` to `ODF` and vice versa
* Fixed Heap Buffer Overflow in the `CSvmFile::Read_META_BMP` method when
  converting `ODP` to `PPTX`

## 8.0.1

### Fixes

* Significantly increased the speed of unpacking the update package through
  the built-in update service for future releases (Windows)
* Fixed the table alignment on a page after printing
* Renamed the form template creation button to PDF Form
* Changed the font family for Arabic language on the application main
  page
* Fixed the Open Document dialog window language if the Arabic interface is
  set in the system
* Fixed changing the text direction in the User Name field when changing
  the keyboard layout if the RTL UI is enabled
* The RTL UI mode is hidden on Windows XP
* Fixed applying a password when opening local files on Windows XP
* Fixed the translation in the drop-down lists of options for the 'Disabled'
  state in the application settings
* Fixed the description of the `DOCX` format in the Save As dialog

#### Document Editor

* Fix crash when clicking comment inside a math equation
* Fix crash when using the Insert caption feature with the Include
  chapter number option
* Fix crash when inserting a copied image using Ctrl
* Fix a problem with rendering collaboration highlight
* Fix an issue with highlighting searching results in some `DOCX` files
* Fix display of highlighting a comment added to RTL text
* Fix text label for Table of Contents in the RTL UI
* Fix an issue with shaping text with different direction (RTL and LTR)
* Improve the calculation of the cursor position in case when it is
  between text with different directions (RTL and LTR)
* Fix an issue with correction of a text selection when passing
  through a complex field
* Fix an issue with calculating the current cursor position while
  selecting elements in table
* Fix selection for the hidden part of complex fields
* Fix an issue with selection draw and cursor positioning in complex
  fields
* Fix position of diacritics when typing in Arabic
* Hide non-printing characters in header/footer label
* Decrease the height of the header/footer label

#### Spreadsheet Editor

* Fix stopping work of the editor when exporting some `XLSX` files to
  `PNG`/`JPEG`
* Fix display of the DBNum1 number format when opening some XLSX files
* Fix display of the Currency format when exporting some `XLSX` to `ODS` and
  reopening
* Fix appearing artifacts when inserting an image via Drag-n-Drop and
  moving it
* Fix saving the current sheet only when exporting a work book to `PNG`/`JPEG`
* Fix display of the #REF! error when adding the VLOOKUP formula with an argument
  which is a reference to another file

#### Presentation Editor

* Fix stopping work of the editor when opening some `PPTX` files
* Fixed the app crash when pressing the `Command` + `,` keyboard shortcut in
  Presenter View (macOS)
* Fixed closing the application when opening a local presentation in its
  own window mode and launching the Presenter View

#### Forms

* Fix crash when expanding the Date field in the forms edited in third-party
  editors
* Fix closing a drop-down list in some PDF forms with the Turn on screen reader
  support option enabled
* Change the default date-time format for a DatePicker form

#### PDF Editor

* Fix crash when opening some `DjVu` files
* Fix annotations offset when exporting to PDF
* Fix the color of the worksheet borders with the light interface theme

#### Security

* Fixed the vulnerability in 'PIVOTVIEW::loadContent' method when converting `XLS`
  to `XLSX`
* Fixed the vulnerability in 'GlobalsSubstream::UpdateXti()' method when converting
  `XLS` to `XLSX`
* Fixed the vulnerability in 'ChartSheetSubstream::recalc' method when converting
  `XLS` to `XLSX`
* Fixed the vulnerability which leads to buffer overflow when converting `ODP` to
  `PPTX`
* Fixed the vulnerability which allows adding a third party file to a document while
  converting `HTML` to `DOCX`
* Fixed the ability to execute the PowerShell commands when converting `DOC` to `PDF`

#### Convert

* Fixed files corruption after converting some `ODT` files to `DOCX`
* Fixed adding the excess 'Default Extension="docxf" parameter when converting
  `DOCXF` to `DOCX`
* Fixed display of a date as a number when opening some `XLS` files
* Fixed losing contents of the cell with an added comment after exporting to
  `ODS`
* Fixed files corruption after converting some `DOC` files to `DOCX`
* Fixed document appearance in another editors after export some `DOCX`
  files
* Fixed data loss when converting some `DOC` to `DOCX`
* Fixed stopping work of some `XLS` to `CSV` conversion
* Fixed files corruption after converting some `ODS` files to `XLSX`
* Fixed data loss on opening some `TXT` files
* Fixed files corruption after converting some `XLSB` files to `XLSX`

## 8.0.0

### New Features

#### All Editors

* Add the ability to encrypt `PDF` files
* Add the Moodle provider
* Add the ability to upload local themes to the Desktop Editors (Windows, Linux)
* Add shortcuts to the Start menu for creating new files to EXE package (Windows)
* Add a list of recent files and the ability to pin them via the context menu of
  the application in Jump List (Windows)
* All logos in the application and installation packages have been updated
* VC Redist 2013 is excluded from the default installation package and
  is not required for the application to work (Windows)
* Add the ability to Select/Deselect all formats on the MSI installer
  file associations page
* Add OS compatibility manifests for executable files (Windows)
* Improved the updates section and the update service for future versions of
  the application (Windows)
* Adapt styles of window control buttons in accordance with OS design (Linux)
* Change the widget for displaying downloads from the portal and the download
  indicator (Windows, Linux)
* Move adding a comment to the entire document from the bottom of the comments
  panel to the settings button
* Add a button for adding a comment to text to the header of
  the comments panel (similar to the button in the toolbar)
* Add the interface translation into Arabic (ar-SA, Arabic - Saudi Arabia)
* All buttons that do not fit in height should be placed into
  More button: category buttons, as well
  as plugins that were opened in the left panel
* Add the setting to enable support for Screen readers
* Add RTL support (beta) to the editors UI

#### Document Editor

* Add partially support for bidirectional text

#### Spreadsheet Editor

* Add the new Goal Seek functionality
* Add the new Series tool for creating number sequences
* Implement a wizard for inserting charts: display a list of recommended charts and
  previews for all types of charts based on the selected data
* Expand cell filling settings
* Add the Expand/Collapse menu item to the toolbar and the context menu
  of Pivot tables
* Add the ability to center a sheet horizontally and vertically when printing
* Add the ability to get a link to the selected range in the viewing mode

#### Presentation Editor

* Add the ability to set the final color for animation effects that change color
* Make animation effect icons inactive if the effect cannot be applied to an object
* Add partially support for bidirectional text

#### Forms

* Switching from the `OFORM` to `PDF` format containing forms in accordance
  with the OOXML format
* Dialog for converting old `OFORM` files to `PDF`
* For the radio button field, add the setting for the name of the selected
  element (Radio button choice)
* Add a chain of tips when working with DOCXF files

### Fixes

#### Security

* Fix vulnerability which allows adding a third-party audio file to a document
  when converting PPT to PPTX (65056)
* Fix vulnerability which leads to buffer overflow when converting ODP to PDF (65915)
* Fix vulnerability which leads to buffer overflow when converting PPT to PPTX (66085)
* Fix vulnerability which allows performing manipulations on the client machine when
  converting HTML to DOCX (63779)
* Fix XSS in the Shape name field when applying an Animation (65186)
* Fix XSS in the Math Autocorrect field when saving the field value (65187)
* Fix XSS in the Spreadsheet Editor cell when opening the Number format list (65881)
* Fix XSS in the Sheet name value when applying Search (65909)
* Fix  XSS in the Custom Number Format when opening a list (65941)
* Fix XSS in the Dropdown List field when opening it (65082)

## 7.5.1

### Fixes

#### All Editors

* Fixed print options (range) tuning for documents and presentations
* Fixed some security issues
* Fixed opening files with size more than 100 MB
* Fixed some issues with composite input
* Fixed issues preventing the application from working on MacOS version < 12.0 ([#1399](https://github.com/ONLYOFFICE/DesktopEditors/issues/1399))
* Fixed working with blocked text fields in dialog boxes
* Improved quality of the SVG images added to the documents ([#102](https://github.com/ONLYOFFICE/DesktopEditors/issues/102))
* Fixed the main window hanging when closing the application after
  working with several document tabs
* Fixed signing of documents/spreadsheets using SVG images

#### Document Editor

* Fixed incorrect painting inserted Text Art
* Fixed an error when combining/comparing documents

#### Spreadsheet Editor

* Fixed issue when cell border became hidden due to hide row with part of
  merged cell
* Fixed equation transformation for Linear/Professional mode switching from
  context menu
* Fixed print issue for Header/Footer
* Fixed crashing of the editor after creating file from password protected XLTX

#### Presentation Editor

* Fixed error on click Header & Footer in Insert tools panel
* Fixed crashing in the Reporter mode on changing slide from end demonstration
* Fixed saving presentations with media files for compatibility with other editors

#### PDF Editor

* Fixed saving document through "Save copy"
* Fixed incorrect processing editor's config (editorType)
* Fixed issue for plugin "Send" when there is no email client installed
* Fixed opening help for PDF editor and files opened for viewing (XPS, DjVu)

## 7.5.0

### New Features

#### All Editors

* Added support for interface scales >200% (225, 250, 275, 300, 350, 400, 450, 500)
* Files from the "Recent files" list of the application have been added to
  the "File" > “Open Recent” section, according to the editor formats
* Updated VLC libraries (for Windows)
* Updated the “About” page and the “Check for updates” block (for Windows)
* Added a list of changes to deb/rpm packages (for Linux)
* Added a warning when the application is closing if several files are opened
* The "Last used" option has been added to the editors settings for
  "Default Zoom Value"
* Add a menu for quick access to the most popular symbols to the button
  for inserting symbols
* Support for SVG images
* Add a setting to hide the toolbar for equation
* Add hints for images in SmartArt objects
* Add the ability to open files protected with a password in the embedded viewer
* Add the ability to edit points of the autoshape border to the right panel
* Only Ctrl + ./Ctrl + , keyboard shortcuts are now used for
  superscript/subscript characters
* Change keyboard shortcuts for moving through the text on macOS:
  * Cmd + Arrow Left – moving to the beginning of the line
  * Cmd + Arrow Right – moving to the end of the line
  * Option + Arrow Left – moving one word to the left
  * Option + Arrow Right  – moving one word to the right
  * Removing one word to the left: Ctrl + Backspace replaced with Option + Delete
  * Removing one word to the right: Ctrl + Fn + Delete replaced with
    Option + Fn + Delete.

#### Document Editor

* Automatic hyphenation
* Change the selection logic, add the “Smart paragraph selection” option
  in Advanced Setting
* Add the “Remove content control when contents are edited” option to content
  control settings
* Change behavior of the Accept/Reject review buttons in the toolbar
* Disable the Zoom out action for the Ctrl + Numpad keyboard shortcut due to
  the conflict with inserting an em dash
* Change the keyboard shortcut for strikeout text formatting on macOS:
  Ctrl + 5 replaced with Cmd + Shift + X
* Change the keyboard shortcut for inserting ellipsis on macOS:
  Ctrl + Option + . replaced with Option + ;

#### Spreadsheet Editor

* The ability to display only formulas in cells
* Trace precedents / dependents
* New function: SORTBY
* Added presets for "Margins" and the ability to show/hide "Print titles" in
  the "File" > "Print" menu
* Add the ability to set a number format in the field settings for pivot tables
* The Show details feature for working with a Pivot Table
* Improvement of the ability to open data on a new sheet by double-clicking
  a value in a Pivot Table
* Autocompletion for days of the week and months when stretching a cell value
* Drag-and-drop for columns and rows
* Add filters by date and the ability to display data with the "Date" format
  in the form of a tree in the Autofilter window
* Inserting images into headers/footers
* External data update for the currently edited source file
* The last used Delimiter and Encoding setting for CSV files is now stored
  locally on the client side
* The ability to insert page breaks from the Layout toolbar
* Add the ability to open the source for external links
* Add the Alt + Down keyboard shortcut for opening the Autofilter window
  when the header of a column with a filter is selected

#### Presentation Editor

* Add the "Morph" transition
* Assigning names to objects in advanced settings
* The "Number slides from" option has been added to the slide size settings
* Notes and Handouts in headers/footers settings
* Slide placeholders have alternative descriptions
* SmartArt insertion is available via a slide placeholder
* Add the ability to navigate to the specific slide with the consecutive
  pressing of the *slide number* + Enter when previewing a presentation
* Change the keyboard shortcut for starting a presentation on macOS:
  Cmd + Shift + Return is used

#### PDF Editor

* Support for the PDF form, annotations, comments and drawings

#### Forms

* Bring settings on the right toolbar to unified appearance

### Fixes

#### Security

* Fix vulnerability which allows reading data from memory when converting
  DOC to DOCX
* Fix vulnerability which allows adding a third party image to a document when
  converting HTML to DOCX

#### Plugins

* Restore working capacity from China

## 7.4.1

### New Features

#### All Editors

* Fixed vulnerabilities with checking the integrity of a digital signature,
 after manipulations with the document structure
* Editors now display the correct error when trying to write a file, opened
 in another application
* Fixed an error that occurs when opening multiple files using drag'n'drop
* Fixed an issue when opening templates which contain slashes in their names
* Fixed incorrect name for the next tab after closing and saving the document
 in front of it
* The latest changes in the file are now included when sending via the Send plugin,
 if they have not been saved
* Fixed the processing of the link, that ends with `default.aspx`, when connecting
 to the Workspace portal
* The Open file location button for a document opened from the portal in a separate
 window without the main one now works
* Fixed working with tabs when documents are opened from the portal and the user
 logs out on the Connect to cloud page
* Fixed online help for macOS systems
* Updated sets of application icons for Jump List (Tasks) on Windows systems
* All components in Windows installation packages are now digitally signed
* A large number of fixes and improvements to the MSI installation package

#### Document Editor

* Fixed displaying of non-printing characters after calling the print preview window

#### Spreadsheet Editor

* Fixed displaying of a document when printing to PDF if the width/height
 of columns/rows were changed
* Fixed the scroll bar display in the filtering window for legacy systems

#### Presentation Editor

* Fixed an error during slideshow auto-run and with system scale >200%
 when opening multiple files using drag'n'drop

## 7.4.0

### New Features

#### All Editors

* The Templates section with online form search has been added to the main page
* The application now uses system (native) dialog boxes
* Added application update service for Windows systems
* The pages in the File menu have been redesigned and correspond to a single style
* The print preview window has added Print to PDF button and the ability to specify:
 page range, number of copies, printing on both sides
* The Draw tab has been added to the Editors toolbar
* The Eyedropper tool and hints for color names have been added to the color
  selection menu
* Added the ability to copy style between graphic objects
* The Save as picture item has been added to the context menu of graphic objects
* Added opacity settings for fill and borders of graphic objects: autoshapes,
  charts, images and others
* Added support for Radar charts
* Added formats for opening in Editors: MHTML, SXC, ET, ETT, SXI, DPS, DPT,
  SXW, STW, WPS, WPT
* Column headers have been added in some dialog windows with lists
* The number of results found has been added to the search box
* Added regional settings for the Danish language (Dansk (Danmark))
* Added help in Turkish
* Added a new Plugin Manager

#### Document Editor

* Added the ability to merge documents
* The ability to change the width and spacing of each column independently
  has been added to the column settings window
* Expanded the number of settings for numbered and multi-level lists
* Added the Recently used section in the lists menu for the current document
* Added the ability to apply the list from the List Options window
* Added the ability to export a document as PNG/JPG images
* Added a list of exceptions for autocorrect capital letters

#### Spreadsheet Editor

* Add the support for new functions: SEQUENCE, XMATCH, EXPAND, FILTER,
  ARRAYTOTEXT, SORT
* Added translation of formulas into Armenian
* The ability to change the case of text has been added to the Home toolbar
* Page Break Preview mode has been added to the View toolbar
* In the Print range settings, the Current sheet option has been replaced with
  Active sheets
* The ability to set First page number has been added to the print settings
* Long/short date formats have been added to the drop-down list of cell formats
* Items for working with pivot tables have been added to the context menu
* The Protect sheet settings window now includes Allow edit ranges
* Added the ability to export a spreadsheet as PNG/JPG images

#### Presentation Editor

* Added a list of exceptions for autocorrect capital letters

#### Forms

* The position of the forms with the Fixed size field option is now calculated
  from the beginning of the page
* Fixed rendering of the frame at the active field for forms with the Fixed
  size field option
* Ability to add a new form without leaving the current one
* Filling in the view mode (the View Form button remains)
* In Edit mode, the current shape has the same fill as all the others
* It is forbidden to fill out forms inside a document sheet in Edit mode
* Since it is forbidden to fill out forms in Edit mode, the default value
  setting (Default value) has been added to the right panel
* Optimized the work of subforms inside complex forms

### Fixes

* `Same as system` item has been removed from the application settings
  (Interface theme) for Linux systems
* All editors received countless fixes

## 7.3.3

### Fixes

#### All Editors

* Fix the application vulnerability CVE-2022-48422 which allows to load a library
  from the current directory (for Linux) (Bug 60244)
* Fix the application vulnerability CVE-2023-30186 with memory exhaustion
  during work with `NativeEngine` function (Bug 60433)
* Fix display of the editor window minimized in the Maximize mode (Bug 58402)
* Fix moving the file placed in a separate window (for Linux) (Bug 45037)
* Fix display of the application window when connecting the second monitor (Bug 60899)
* Fix the year in the About section (for MacOS) (Bug 61421)
* Fix a new file name when creating in Polish interface language (Bug 60764)
* Fix display of the Help contents (Bug 61144)
* Fix an encrypted file name when saving, if it is specified in Cyrillic (Bug 61243)
* Fix display of the More button when the application scaling is more than
100% (Bug 61219)
* Fix crash of the editor when opening a document in a separate window (Bug 61262)
* Fix display of the Print to PDF button in the Print preview window for German
interface language (Bug 61510)

#### Spreadsheet Editor

* Fix hangup of the editor when printing the XLSX file (Bug 61019)
* Fix display of the Edit formatting rule window when the interface
scaling is 125% and 175% (Bug 60952)
* Fix printing a spreadsheet if the page size settings are specified (Bug 61214)
* Fix changing the date format when saving the workbook to PDF (Bug 56499)
* Fix saving data to the PDF format from the XLSX file (Bug 60334)

#### Presentation Editor

* Fix crash when uploading a presentation to the Private Room (Bug 51001)
* Fix display of the presentation themes in the Private Room with the
Classic, Green leaf, Lines, Safaryi templates (Bug 61430)

#### Forms

* Fix crash when opening the OFORM files (Bug 61142)

#### PDF

* Fix endless loading of the PDF file (Bug 60923)
* Fix printing an empty sheet in the PDF files (Bug 61192)

## 7.3.0

### New Features

#### All Editors

* Unified appearance for tooltips (Windows, Linux)
* Window shadow effect (Windows only)
* Jump List (Tasks) for the application shortcut in the start menu and
taskbar (Windows 7 and later)
* Abandoning the third-party update window and reworking the Check for updates
automatically option (Windows 7 and later)
* Dialog windows (file manager and print) are replaced with the system
ones (Linux only)
* Support for xdg-desktop-portal in the file dialog window (Linux only)
* Use the file name when printing to PDF by default (Linux only)
* Equation quick access panel
* 3D Rotation settings for 3D charts
* Display of chart error bars (for opening only)
* Inserting Smart Art objects
* Uzbek dictionaries for spell checking: `Uzbek (Cyrillic)` and `Uzbek (Latin)`
* Presets for inserting horizontal and vertical text boxes
* Ability to hide left and right panel on the `View` tab of the top toolbar
* Width of the styles / themes panel now fits the whole number of items
* Grouping for table templates
* Cell styles in the OLE object editor
* Ability to resize dialog windows for editing charts, OLE objects, and mail
merge recipients
* Unified appearance for dialog windows, context menus, toolbar, etc.
* Optimizing display of comments
* Changed metafiles conversion to SVG
* Reading and writing PDF are combined in a single library to optimize work
* Quick print function (Windows, Linux)
* Changed default logic of work with local documents locked for editing
(Windows, Linux)

#### Document Editor

* Support for entering equations in two modes (Unicode and LaTeX)
* Ability to protect a document by setting a restriction on editing
* Button for accessing to statistics in the status bar
* Support of relative links to local files

#### Spreadsheet Editor

* Watch Window
* Ability to select multiple items using Ctrl/Shift in the Watch Window
* Support for new functions: `TEXTBEFORE`, `TEXTAFTER`, `TEXTSPLIT`, `VSTACK`,
`HSTACK`, `TOROW`, `TOCOL`, `WRAPROWS`,  `WRAPCOLS`, `TAKE`, `DROP`, `CHOOSEROWS`,
`CHOOSECOLS`
* Support for updating links to external files and the ability to create these links
* Ability to add a link between files within the portal using Paste Special
* Ability to insert data from the XML file (XML Spreadsheet 2003 is supported)
* Changed preview size for cell styles
* Support of relative links to local files

#### Presentation Editor

* Support for entering equations in two modes (Unicode and LaTeX)
* Guides and Gridlines settings in the `View` tab and the context menu
* Tooltips when moving guides and the ability to remove the selected guide
* Paste Special parameters for a slide
* Ability to save a shape (graphic object) as a picture in the context menu

#### Forms

* New fields: `Date and time`, `Zip Code`, `Credit Card`
* Managing roles: adding, editing, removing roles, assigning them to fields
* Ability to preview the `DOCXF` file from the point of view of each created role

### Fixes

* Fix the XSS vulnerability when creating a new style
* Changed the Signature Setup window
* New captions to fields
* Show sign date option is enabled by default when adding a signature
* Tip in the Instructions for signer field
* Fixed application path when installing MSI in non-English locales (DesktopEditors#1157)
* All editors received countless fixes

## 7.2.1

### New Features

* Add support for the `REGISTER_NONE` and `REGISTER_<file type>` parameters to
set associations during silent installation of msi package (Windows only).

### Fixes

#### All Editors

* Major improvements in the fonts render engine. Removal of `Alternative input` settings
* Fix opening the "Open Files" window (Bug #33107)
* Fix image loss when printing a file on Linux (Bug #59266)
* Fix image cropping when printing a file (Bug #59263)
* Fix the application crash when printing the PPTX file (Bug # 59354)
* Fix the application crash when printing the PDF file which contains a raster
image (Bug #59161)
* Fix printing images in the OXPS files (Bug #59226)
* Fix printing 3D charts (Bug #59187)
* Fix printing the current page of the XLSX file (Bug #59208)
* Fix proportions when printing on a sheet which does not coincide with
the original format (Bug #59223)
* Fix simultaneous opening of several application windows by shortcut (Bug # 36633)
* Fix updating data about the VCRedist 2013 package installation (Bug #58771)
* Fix switching to the correct tab when opening a file with Drag'n'Drop (Bug #59024)
* Fix image rotation when printing a file (Bug #59258)
* Fix closing a document which are opened in separate window using
the context menu (Bug #58347)
* Fix choosing a certificate when signing a document on Linux (Bug #59116)
* Bring the Contrast Dark theme name to a single view in the application
settings (Bug #58753)
* Fix the problem with the window focus when clicking on the document area (Bug #56672)
* Change the name of the system theme in the application settings from
System default to Same as system (Bug #59010)

#### Document Editor

* Fix numbering in Portuguese or Basque language (Bug #59091)
* Fix the problem with review types when splitting a paragraph (Bug #58512)
* Fix the problem with the special paste button (Bug #59149)
* Fix crash on opening docx (Bug #59212)
* Fix the problem with reading the `rPrChange` property and review such
files (Bug #59205)
* Fix scrolling in the co-edit view mode (Bug #57928)
* Fix the problem with performing the global undo (Bug #59270)
* Fix the problem with setting the bold property for text in the complex
script (Bug #59289)
* Fix the special paste position (Bug #59139)
* Fix saving a document in the Final / Original modes (Bug #59347)
* Fix the problem with updating content of a Ref field (Bug #58606, Bug #59278)

#### Spreadsheet Editor

* Fix hangup on opening the xlsx file (Bug #58112)
* Fix special paste via hotkeys (Bug #59148)

#### Presentation Editor

* Fix animations problems (Bug #59301)
* Fix opening the pptx file (Bug #59308)

#### PDF Viewer

* Fix search highlight (Bug #59069)
* Fix tooltip language for preview (Bug #59087)

#### Forms

* Implement saving text field formats to PDF (Bug #58901)
* Add a default form key when creating new forms
* Fix image track display (Bug #59120)
* Fix the problem with highlight of a fixed form (Bug #59105)
* Fix duplicating fixed forms when saving to PDF
* Fix saving a form field format (Bug #58901)
* Fix the problem with converting a complex field to a fixed form (Bug #59262)
* Fix field detection in selection (Bug #59278)
* Fix the problem with entering text to a form (Bug #59290)
* Fix the context menu for some forms files (Bug #59278)
* Fix the problem with working with complex fields and simple fields (Bug #59345)
* Fix keys list problems (Bug #59377)
* Fix the problem with canceling filling in the form on form blur (Bug #59373)
* Fix the problem with a key of complex forms (Bug #59374)
* Fix the complex form filling problem for forms with the same key (Bug #59375)
* Fix the problem with printing form borders filled with placeholders (Bug #59378)

## 7.2.0

### New Features

#### All Editors

* Show warning on macros execution if connection to another host. Fix CVE-2021-43446
* Vector printing if the page does not contain gradient fills
* Removed the restriction on the minimum window size
* Top toolbar optimizations for smaller screens
* Added the ability to choose "Contrast Dark" or "System default" interface
  theme
* Redone of icons in header line
* Redone of settings page in the editors
* New interface languages - "Portuguese (Portugal)" and "Armenian"
* Improved color selection component
* The ability to disable the alternative menu in the editors
* Completely redesigned search inside the document
* New hotkeys for "Special Paste"
* Added "Cut" and "Select All" buttons to the toolbar next to Copy/Paste
* Major improvements in Font engine (For languages like Bengali or Sinhala)
  (only in Document Editor and Presentation Editor)
* Ligatures support
* Ability to insert tables as OLE object
* Support for images as a bulleted list and the ability to work with them
* Major improvements in "EMF" and "WMF" files rendering

#### Document Editor

* Ability to remove Header/Footer from toolbar
* Ability to insert current heading in TOC
* New warning if there is no TOC in document
* Navigation panel renamed to "Headings"
* Major improvements in "pdf", "djvu", "xps" convert to "docx"
* Correct display greek letters as numbered list items

#### Spreadsheet Editor

* Ability to "Switch rows and columns" for Chart
* New "Italiano (Svizzera)" language for regional settings
* Row number highlight for filter
* Remove "First sheet" and "Last sheet" from bottom toolbar
* Selection of copied range
* Pivot table option - "Auto-fit column widths on update"
* 1904 date system support

#### Presentation Editor

* Animation with Custom path
* New advanced settings "Placement" tab for graphic images
* Added VLC libs so codecs are not required for video and audio playback

#### Forms

* Search in embedded and forms mode
* Change field width for "Comb of characters"-enabled field
* Ability to set tag for field
* New "Format" and "Allowed Symbols" settings for field
* New field types - "Phone number", "Email Address" and "Complex Field"

### Fixes

* Various fixes and updates for all components

## 7.1.1

### Fixes

#### All Editors

* Fix rendering list of fonts if there is a lot of fonts (Bug #46495)
* Fix rendering of some Chinese fonts (Bug #48564)
* Update help entries

#### Document Editor

* Fix lost text box in Header (Bug #56940)
* Fix incorrect table width for some doc file (Bug #56901)
* Fix convert of some docx files (Bug #57068, Bug #57177)
* Fix color of SmartArt figures in docx -> odt convert (Bug #57104)
* Fix page count in specific doc file (Bug #57334)
* Fix insert page with merge cells and drag'n'drop (Bug #57305)
* Fix zoom while touch-pad scrolling (Bug #56029)
* Hide "Create new" for offline pdf/djvu/xps files

#### Spreadsheet Editor

* Fix all sheets display while saving as pdf (Bug #49163)
* Fix zoom change with touch-pad on MacOS (Bug #57249)

#### Presentation Editor

* Fix re-save of some pptx files (Bug #57070)
* Fix test align for some ODP files (Bug #57214)
* Fix saving SmartArt in groups (Bug #57112)
* Fix crash on drawing animation labels by shape track

#### PDF Viewer

* Fix lost text in PDF -> ODT (Bug #57274)
* Fix calling translate plugin (Bug #53808)

## 7.1.0

### New Features

#### All Editors

* Use system scaling option for screen on Windows 10 and later
* New menu for inserting shapes (with list of recent used)
* Ability to edit points of a selected shapes
* Ability to open new diagram types: Pyramid, Bar (Pyramid), vertical and
  horizontal cylinders, vertical and horizontal cones
* Ability to crop a selected image to shape
* Ability to see your file protection password when entering it
* Support for SmartArt objects without converting into a group of objects
* New UI language on Windows/Linux (Galego/Galician)
* New UI languages on macOS (Belarusian, Bulgarian, Catalan, Danish, Dutch,
  Finnish, Galego, Greek, Hungarian, Indonesian, Japanese, Korean, Latvian,
  Norwegian, Romanian, Slovene, Swedish, Turkish, Ukrainian, Vietnamese, Lao)
* Gradient fill icon shows the chosen colors

#### Document Editor

* Ability to convert PDF/XPS files into editable files
* New toolbar tab: View
* Ability to accept/reject changes from the context menu
* Ability to use special symbols when searching within documents
* Ability to add a period with a double-space
* Add Chinese/Japanese/Italian language to Watermark settings
* New viewer for PDF, XPS, DjVu files with major performance improvements
  All operations are performed on the client side.
* Ability to use the Page Thumbnails panel and to display the document's
  contents on the left sidebar for PDF files
* Support for external and internal links in PDF opening
* Ability to use Hand/Select tools in PDF viewer
* The Document Info section of the Data tab contains information about PDF,
  XPS, DjVu files

#### Spreadsheet Editor

* Using a built-in preview panel before printing out a spreadsheet
* New view settings: Combine sheet and status bars, Always show toolbar,
  Interface theme, Show frozen panes shadow
* New currencies as per ISO 4217 without needing to change the locale
* Using tips when working with formulas for tables
* Ability to set a text qualifier when importing text from TXT/CSV
* Support for XLSB files for opening

#### Presentation Editor

* New toolbar tabs: Animation, View
* Animations can be added to the presentation
* Ability to duplicate slides using the Add slide menu
* Ability to move a slide to beginning/end using a slide context menu
* Ability to add a period with double-space

#### Forms

* Ability to zoom a form

### Fixes

* All components received countless fixes

## 7.0.2

### Fixes

Fix the problem with locking files when opened from mounted network locations (Linux)

## 7.0.1

### New Features

#### All Editors

* Spelling language detection (Windows only)

#### Spreadsheet Editor

* `French (Switzerland)` regional setting (Bug #53978)

### Fixes

#### Document Editor

* Fix changes in text position (Bug #54485)
* Fix JS error while changing font in some files (Bug #55280)
* Fix the problem with calculating the position
  of flow objects lying in a table cell (Bug #51933)
* Fix the problem with calculating the position of
  a drawing object in the header (Bug #55398)
* Fix the problem with calculating header/footer.
  Forbid to change the page number of a header
  when calculation in progress (Bug #55403)
* Fix the problem with calculating the position
  of a drawing lying in a table cell
  with vertical alignment to the bottom or center (Bug #55406)
* Fix the problem with calculating page count stage (Bug #55458)
* Fix the problem with text position calculation for rotated table cells (Bug #54200)
* Fix `Shift + (` shortcut (Bug #55356)

#### Spreadsheet Editor

* Fix opening protected workbook in Excel (Bug #55027)
* Fix JS error while Find and Replace empty cell (Bug #54999)
* Fix compatibility of some files with Excel (Bug #54956)

#### Presentation Editor

* Fix shape position in slideshow mode (Bug #55068)

#### Forms

* Fix problem float characters limit (Bug #55410)

## 7.0.0

### New Features

* Added Liferay provider connection options
* Added kDrive provider connection options
* Added ability to launch editor in a single window
* New UI languages (Belarusian, Bulgarian, Catalan, Danish, Dutch, Finnish,
  Greek, Hungarian, Indonesian, Japanese, Korean, Latvian, Norwegian, Romanian,
  Slovene, Swedish, Turkish, Ukrainian, Vietnamese, Lao)
* 125% and 175% interface scaling support (Windows, Linux)
* Ability to setup editor launch mode
* New sort types for Comment left sidebar
* Ability to call menu entries by pressing `alt+key`
* New canvas zoom options (up to 500%)

#### Document Editors

* Completely new mode for creating, filling and sharing forms
* Dark Mode (dark canvas background and other interface changes)
* New settings to change review mode `Track Changes Display`
* Ability to select local file for `Mail Merge` for cloud-stored files
* New setting for AutoFormat as you type -> hyperlinks and network paths

#### Spreadsheet Editor

* Version History
* Ability to protect spreadsheet files and separate sheets
* Ability to show other users cursor in co-edit mode
* Ability to separate sheets and status bar
* `pt-br` formulas description and translation
* Do not loose Query Table data
* Copy sheet with drag-n-drop with holding `ctrl`

#### Presentation Editors

* Ability to display animations
* Slide animation settings moved to top Tab
* New setting for AutoFormat as you type -> hyperlinks and network paths
* Ability to save presentation to `JPG` and `PNG`

### Fixes

* All components received countless fixes

## 6.4.2

### Fixes

#### All Editors

* Fixed interaction with Community server
* Fixed theme initialization in app loader
* Fix JS errors while copy chart from Document Editor
  to Presentation Editor (Bug #52844)

#### Documents Editor

* Fix JS error while comparing some specific docx files (Bug #52909)
* Fix JS error while undo in compare mode (Bug #52865)

#### Spreadsheet Editor

* Fix lost gradient in some files (Bug #52801)

## 6.4.1

### New Features

* Major improvements in support of chart styles
* Ability to Resolve all comments
* Change list symbols render
* Add chart styles for users with visual impairment
* Add ability to use tab\shift+tab in some controls
* Ability to view unique user link count on info page
* Improved render of CJK fonts in PDF files

### Document Editor

* Ability to convert text to table
* Ability to convert table to text
* Auto-capitalize first letter
* New review mode: Simple markup

### Spreadsheet Editor

* Ability to add/remove/edit conditional formatting
* Ability to add sparklines
* Change select by pressing `tab` + `enter`
* Data import from txt, csv
* Add setting for hyperlink auto-correction
* Freeze panes presets
* Setting for `show zeros` in cells
* Chain comments support
* Add argument names to function wizard

### Presentation Editor

* Version History
* Ability to hide notes panel
* Auto-capitalize first letter

### Fixes

* All components received countless fixes

## 6.3.1

### New Features

* Added Seafile provider connection options
* Interface Themes support
* 150% interface scaling support (Windows, Linux)
* Spellchecker implemented as SharedWorker. No more back-end service for spellchecker
* Ability to add file to favorites (must be supported on DMS side)
* Password protection support
* New chart types (lines and scatter)
* Check hyperlinks for 2083 symbol length

### Document Editor

* Wrapping for shapes in Top Toolbar
* Indents settings in Paragraph Right Sidebar
* Change Register operation in Top Toolbar
* Change List Level operation
* Export to html, fb2, ePub

### Spreadsheet Editor

* Add new chart type - combo
* Redone Chart Advanced Setting with more axis settings
* Add ability to set axis label format
* New date format "YYYY-MM-DD" (ISO 8601)
* Cell Indent setting in Table Right Sidebar
* Opening of Microsoft Office XML 2003 files
* Group and Ungroup operation for Pivot Tables
* XLOOKUP function

### Presentation Editor

* Slide opacity setting
* Setup columns in shape via Top Toolbar
* Presentation Animations are saved after export from our editor

### Fixes

* All editors received countless fixes

## 6.2.0

### New Features

#### All Editors

* Ability to use Tab/Shift+Tab in some dialog windows
* Change color of loader to darker one
* Ability to setup font size 300pt (409pt for Spreadsheets)
* Implemented a new Document Server integration scheme
* Ability to protect documents, spreadsheets and presentations using a digital signature

#### Document Editor

* Ability to insert Table of Figures

#### Spreadsheet Editor

* Ability to insert slicers in pivot tables
* Data Validation settings
* Ability to cancel auto-expansion of tables
* Support of custom number format
* GROWTH, TREND, LOGEST, UNIQUE, RANDARRAY functions support

#### Presentation Editor

* Ability to setup auto-format as you type
* Buttons for increase-decrease font size

### Fixes

* All editors received countless fixes

## 6.1.0

### New Features

#### All Editors

* Complete redone html-based formats (`ePub`, `mht`, `html`)
* `fb2` format can be opened in viewer
* Redone gradient control and ability to set custom angle for gradient fill
* New icons in context menu
* Add support of AutoFormat as you type
* Apply button in File menu always visible
* Ability to copy comment from left sidebar
* Translate plugin uses Google Translate, instead of Yandex

#### Document Editor

* Ability to show line numbering
* Ability to add cross-reference
* Add support of endnotes
* Ability to edit AutoCorrect list
* Select Data button in Chart Editor

#### Spreadsheet Editor

* Ability to work with sheet view (available only for paid version)
* Support of editing data ranges in Chart
* Redone cell editor height change
* New cursor for column\row hover
* Ability to hide freeze pane shadow
* Pivot Table can be inserted from `Insert` tab

### Fixes

* All components received countless fixes

## 6.0.2

### Fixes

#### All Editors

* Fix problem with insert BMP image in doc (Bug #47276)

## 6.0.1

### Fixes

#### All Editors

* Actualize Help

#### Document Editor

* Fix losing comments added to docx (Bug #46770)

#### Spreadsheet Editor

* Fix pivot refresh in R1C1 (Bug #46052)

#### Convert

* Fix error while opening specific xls (Bug #46728)

#### Back-end

* Fix several vulnerabilities
* Fix Path Traversal vulnerability via `download as` params
* Fix ER_DATA_TOO_LONG: Data too long for column 'callback' at row 1
* Fix problem with generating new presentation theme (Bug #46754)

## 6.0.0

### New Features

#### All Editors

* Option to adjust application interface scaling (Windows, Linux)
* Autofit settings for shape
* Ability to insert special characters
* Autorun settings for macros
* Selecting an image from storage for watermarks, shapes and slides filling
* Added an autocorrection list
* Redesign of color selection component
* Ability to change a position and size of chart elements
* Hotkey Ctrl + 0 for zoom resetting
* Changed a behavior of hiding icons in tabs when editor window is reducing

#### Document Editor

* Ability to insert date and time
* Ability to print selection in view mode
* Converting an equation from old formats
* Changed placeholder for content controls
* Redone the algorithm the justifying of a paragraph with condensing spaces

#### Spreadsheet Editor

* Full support of pivot tables
* Autofilter settings in pivot tables
* Support of open all existing in file conditions for data bar conditional formatting
* Support of open all existing in file gradients for data bar conditional formatting
* Full support of slicers for format tables
* Special paste settings
* Ability to move a sheet from one workbook to another
* Internal link to named range
* Print titles
* New component for cells selection
* Ability to remove duplicate values
* Ability to insert function via Function Arguments dialogue
* Wrap Text and Shrink to Fit settings in right toolbar
* Vertical Text option in text orientation settings
* Ability to change the function in Total Row for formatted table
* Delimiter settings for Special Paste and Text to Columns dialogue
* LINEST function
* Hotkeys Ctrl+Shift+'Plus sign' and Ctrl+Shift+'Minus sign' for date and time insertion
* Hotkey Shift+F3 for a function insertion
* Status bar settings
* New mouse actions for work with format tables

#### Presentation Editor

* Changed interface for internal link
* Ability to print selection in view mode
* Redesign of bullet and numbering list menu

### Fixes

* All editors received countless fixes

## 5.6.4

### Fixes

#### Back-end

* Fix several vulnerabilities in convertion app (Bug #46348, Bug #46352, Bug #46353,
  Bug #46384, Bug #46434, Bug #46436)
* Fix vulnerability in TXT converter (Bug #46437)
* Fix Path Traversal vulnerability via image upload params (Bug #46113)
* Fix Path Traversal vulnerability via `savefile` param (Bug #46037)
* Fix Path Traversal vulnerability via Convert Service param (Bug #45976)

## 5.6.0

### New features

#### All Editors

* Support of Private Rooms plugin (ONLYOFFICE Enterprise Edition 11.0 needed as well)
* Possibility to gain access to some features of commercial versions Document Server

### Fixes

#### All Editors

* Fixed opening zero-bytes files created with MS Office folder menu
* Fixed an issue with opening long path files (Bug 45117)
* Added ability to run an application with system title bar by
  --system-title-bar flag (Linux) (Bug 43189) (#271)
* Fixed an unexpected application window behavior after presentation showing was
  ended (Bug 44968)
* Fixed an unexpected application behavior after undocking window with presenter
  mode (Bug 45483)
* Fixed an ability of resizing application windows on macOS (Bug 45135)
* Fixed an issue with connecting to cloud servers if url contains spaces (Bug 42293)
* Fixed an issue with restoring application window after some scenarios (Bug 45292)
* Fixed a dialog window displaying while all application windows is closing
  (Bug 44974)
* Fixed a window title scaling on HiDPI displays in some scenarios (Bug 45060)
* Fixed a duplication of print button after undocking PDF-viewer window (Bug 45170)
* Some translations in dialog windows was improved
* Fixed a position of application window after printing operations was canceled
  (Bug 45003)
* Fixed an issue with displaying artifacts on about page in some scenarios (Bug 44684)
* Fixed an issue with displaying artifacts after installation on Windows 10 was
  finished (Bug 45089)
* Fixed an issue with user name updating while document is opened (Bug 45254)
* Added user name limitation in field (Bug 44742)
* Fixed an issue with locking modal dialogues while print dialogue in opened and
  updocked (Bug 42791)
* Fixed an editor tab position after window is attaching (Bug 44749)
* Added custom title for Windows Apps entry in Add or Remove Programs
* Fixed unexpected system rebooting after VSRedis installation
* Fixed displaying of dialogue windows on some linux color schemes (Bug 31995)

#### Document Editor

* Fixed in issue with autocolor feature for graphical objects in some DOCX user
  files (Bug 45460)
* Fixed an issue with increasing font size in some DOCX user files (Bug 44852)
* Fixed disabling undo/redo buttons after the documents comparing
* Fixed incorrect displaying of some PDF user files (Bug 45336, Bug 39097, Bug 19078)
* Fixed incorrect displaying of watermark on CJK languages (Bug 45886)
* Fixed an export of some DOCX user files to PDF (Bug 45319)

#### Spreadsheet Editor

* Fixed invalid icon in cells border menu (Bug 45910)
* Fixed an error with copy and past format table in some XLSX files (Bug 45731)
* Fixed an error with format table creation in some XLSX files (Bug 45773)
* Fixed an error with entering big data in last partially view cell (Bug 45653) (#903)
* Fixed an appearance of color selection dialogue box for bullet lists (Bug 45417)

#### Presentation Editor

* Fixed an appearance of color selection dialogue box for bullet lists (Bug 45417)

#### files editing/convertion

## 5.5.1

### New features

#### All Editors

* Multi-Window mode (Windows, Linux)
* Loading speed improvements
* `Symbol table` now is system component, not a plugin
* New button `Top Toolbar -> Collaboration -> Remove comments`
* Replace `Default Size` button to `Actual Size`

#### Document Editor

* Ability to remove table cells
* Ability to insert several rows\columns
* Ability to add titles for shapes, table and levels
* New options for margins
* New options for bullet lists
* Ability to draw and erase table
* Ability to edit gutter and mirror margins

#### Spreadsheet Editor

* Added support of reading drop-down lists.
* Added support of reading data validation.
* Ability to recalculate all formulas
* New scale options
* New options for cell fill
* Ability to set Cell Snapping
* Sheets multi-select
* Bullets and numbering options from context menu
* Ability to change bullets marker
* New spellchecker options
* Ability to sort by several columns\rows
* Option for setting separators

#### Presentation Editor

* Ability to add object to slide template
* Ability to reset slide
* New list settings
* Ability to add object to placeholder

### Fixes

#### All Editors

* All components received countless fixed
* Localization improvements
* Fixed some security issues
* Fix some more issues with user files

#### Document Editor

* Fixed an issue with comment duplication in other editors (bug #44689)

#### Spreadsheet Editor

* Better support of TIME function (bug #44849)

#### files editing/convertion

* Fixed some security issues
* Fixed an issues with DOC, RTF and XLSX formats(bug 44756) (bug 44934) (bug 44840)
* Fixed corrupting of mime-type after some DOCX editing (Bug 44957)

## 5.4.2

### Fixes

### All Editors

* Improved compatibility with macOS 10.15 Catalina

#### Document Editor

* Fix the problem with removing previously added text by
  other user in the review mode (bug #43183)
* Fix the problem with moving text in the review mode
  (bug #43238)
* Fix the problem of inserting a table over another table
* Fix the problem with reviewed numbering
* Fix some problems with watermarks

#### Plugins

* Fix starting PhotoEditor plugin (bug #42473)
* Fix issues with YouTube plugin

## 5.4.1

### New Features

#### All Editors

* More options for Paragraph Spacing
* Ability to set paragraph Outline level
* Ability to get current color scheme
* Redone Document Info page
* Better and more templates for tables
* Select languages using keyboard (bug #24317)
* Ability to show shadow for images/shapes
* Add mentions to comments
* Show multi-gradient fill in shapes (bug #40719)

#### Document Editor

* Ability create new style - next style same as previous
* Ability to add watermarks
* Ability to save docx in mode compatible with old versions
* Add tooltip for table styles

#### Spreadsheet Editor

* Ability to change look of chart elements
* Ability to set Headers and Footers
* New options for working with formulas
* Ability to group data
* Spellchecker
* Ability to resize autofilter window
* Show the number of cells in autofilter window
* Save 10 last used functions
* Set default value for regional settings (bug #41549)
* Asynchronous loading of formulas

#### Presentation Editor

* New themes for slides
* Ability to set Headers and Footers
* Ability to insert slide number
* Ability to insert date/time
* Add tooltip for table styles

### Fixes

#### All Editors

* Fix detecting document info as document change (bug #42717)
* Fix paste in canvas after opening settings
* Fix some issues with loading of translations

#### Document Editor

* Fix the problem with drawing a track around a content control (bug #42657)
* Fix the problem with accept/reject in case when moved text gets into selection
  (bug #42665)
* Fix the problem with deleting text that was previously added by the same user
  (bug #41242)
* Fix "No image uploaded" for Watermark background (bug #42832)
* Fix rules unit of measurements (bug #42608)
* Fix some watermark bugs
* Fix style list in `Create New Style` window on small window size (bug #42799)
* Fix changing display mode for track changes (without plugins tab)

#### Spreadsheet Editor

* Fix opening some files with pivot table without pivot style
* Fix JS error in `SUBTOTAL` function (bug #42833)
* Fix scale options while printing (bug #34704)
* Fix adding image from storage (bug #42789)
* Fix auto-sum icon
* Fix button icons (chat, comments)

#### Presentation Editor

##### doc

* Fix extended comments

##### docx

* Fix bookmarks saving inside hyperlink

##### xls

* Fix marker filters in some xls (bug #42239)
* Fix image size in save to xls (bug #42618)
* Fix group data display (bug #42216)

##### xlsx

* Fix tooltip for data validation (bug #42667)
* Fix Excel recovery error for files with comments (bug #42968)
* Remove reply duplicates (bug #42969)

##### odf

* Fix error in headers/footers
* Fix print areas (bug #42654)
* Fix column width (bug #42790)
* Fix cell color (bug #42932)
* Fix link to formatted as table (bug #42938)

## 5.3.5

### New Features

#### Plugins

* Translations for Photo Editor plugin

### Fixes

#### All Editors

* Fix connection to Community Server v10.0.4
* Fix bugs in encryption mode

#### Document Editor

* Fix JS error while undo insert empty row in table (bug #41995)
* Fix the problem with adding an equation inside a hyperlink
* Fix crash while opening file with math created by aspose

#### Presentation Editor

* Fix background color of slide

#### x2t

* Decode xlsx escaped chars (bug #36575, #41890)

## 5.3.4

### No public release

## 5.3.3

### Fixes

#### All Editors

* Improved HiDPI screens compatibility
* Added Chinese as UI language
* New placements for undo-redo, save and print button in top toolbar
* 250 document languages (mostly without spellchecker)
* Completely redone font engine (Better support of CJK fonts and much more)
* Ability to flip and rotate shape/images
* Ability to crop images
* Adding bookmark do not close bookmark window
* Comments are show in all edit-view modes
* New hotkeys on MacOS
* Add options for objects align (align to page, margin, slide)
* New hints for shapes (Bug #20091)
* Completely new photo editor plugin
* Plugin for sending document via system email client
* Fix some more problems with SVG
* Fix a lot of bugs with drawings positioning

#### Document Editor

* Formulas in Tables
* Save as DOTX, PDF-A, OTT
* Show review changes in view mode
* Can't remove review changes of another user
* Can't remove a comments of another user
* Add description for moved text and move to changed text in Review mode
* Get link to bookmark
* Search selected text
* Add support for calculating tabs in word2013 style that lies to the
 right of the right margin
* Fix JS error while scrolling in mail merge window (bug #41787)
* Fix JS error while opening some specific docx (bug #41847)
* Fix JS error while using final mode in review mode (bug #41846)
* Fix the problem with updating positions in the inner
  classes within a paragraph (bug #41848)
* Do not add changes to reviews with changes of the text properties
  if in fact there have been no changes (bug #41833)
* Fix critical bug on setup hideContentControlTrack property
* Fix show changes of second user if show changes disabled (bug #41576)
* Fix the problem with accepting/rejecting review changes
* Fix JS error while entering text in content control in specific docx (bug #41687)
* Fix the problem with calculating numbering value with merged cells (bug #41699)
* Fix JS error while undo entered text in review mode (bug #41708)
* Fix deleting whole TOC field after selecting it (bug #41714)
* Fix showing numbering as changes for review in specific document (bug #41518)
* Fix opening Modelling_scholarly_communication_report_final1.docx (bug #41717)
* Fix crash on refresh recalculated data
* Fix bug with moving object in group
* Fix the problem with rendering WMF files (bug #41495)

#### Spreadsheet Editor

* Български, Svenska (Finland), Svenska (Sverige) number format
* Translates of formulas to Italian
* Go to link by click, not control click
* `ASC`, `BETAINV`, `HYPERLINK` formulas
* Support of Print areas
* Ability to set exact text orientations in degrees
* Text to column Wizards
* Paste Text Wizard
* Save as XLTX, PDF-A, OTS
* Support of Array Formula
* Icon and Data Bars Conditional Formatting
* Gradient and Texture cell fill
* Show hint with function/arguments description when typing function
* Show min and max values in status bar
* Distribute objects
* Redone cut cell process (cell not removed after cut immediately)
* Fix JS error for `Replace all` in some cases (bug #41760)
* Fix column index error while insertion
* Fix add changes to history on drawing sparklines
* Fix undo moved cell in print area (bug #41723)

#### Presentation Editor

* Save as POTX, PDF-A, OTP
* Add font rendering option
* Search and replace text
* Internal hyperlinks: entering the slide number manually
* Possibility to insert audio/video content

## 5.2.8

### Fixes

* Major bugfix for interaction with Nextcloud and ownCloud portals

## 5.2.4

### New features

* Added an option to change the UI language
* Added an option to change the user name
* Improved HiDPI screens detection
* Extended the list of providers for collaborative portals (ownCloud, Nextcloud)
* Added encryption options (test mode)

#### All editors

* Add warning when open file protected with password
* Don't show resolved comments by default in Document and Spreadsheet editor
* Customize availability of help in the editor
* Add File and Plugins tabs for viewers
* Mark username by color in the comments, review changes, chat messages
* Show edit-mode users in format
* Don't duplicate online users in the left chat panel
* Sort comments in the popover by ascending creation time

#### Document Editor

* Ability to work with bookmarks
* Ability to add/change hyperlinks anchored to bookmarks/headings
* Change numbering value, start/continue numbering
* Ability to continue numberings
* Content controls settings (highlight and appearance)
* Review changes and comments are in combined window
* Add page presets А0, А1, А2, А6 (bug #36583)
* Enable closing chart dialog while loading (bug #36870)
* Change encoding format for txt files (bug #36998)
* Add mode for filling forms
* Enable closing window when save to txt
* Enable inserting shapes when shape is selected
* Check new revisions in fast co-editing mode
* Save track-changes option for file key

#### Spreadsheet Editor

* Cell settings in the right panel
* Add Layout tab: save margins, page size, orientation for sheets,
 align/arrange, group/ungroup objects (shapes, images, charts)
* Added hint for autofilters
* Change encoding format for csv files (bug #36998)
* Save page options to file before printing
* Add ability to view Combo Charts
* Enhanced completely rewritten scroll
* Support of R1C1 references style

#### Presentation Editors

* Add hints to presentation themes (bug #21362)
* Add presenter preview in the viewer (bug #37499)
* Enable closing chart dialog while loading (bug #36870)

### Fixes

#### All editors

* Update translations
* Fix position for zoom buttons in the toolbar
* Fix tab 'File' lost active state when click inner panels
* Fix `Replace image by url` in context menu (#37651)
* Fix copy comments from comment balloon (#37666, #35896)
* Fix footnote dialog layout (#37660)
* Fix error while changing shape connector (bug #37788)
* Fix error while changing default tab in shape (bug #38084)
* Fix opening custom color for shape (bug #37841)
* Fix comment loss from other user (bug #37570)
* Fix bug with cff fonts (glyph loader)
* Fix error while `ctrl+s` in chart editor (bug #39254)
* Remove 'command+h' hotkey for MacOs
* Fix special paste icon while inserting ClipArt (bug #39462)
* Show conversion error in case of pdf renamed to docx
* Fix bug with solid fill without color
* Fix opening presenter view on ownCloud\Nextcloud (bug #39559)
* Fix bug when apply new font (current font name and new name are empty)
* A lot of bug fixed in all editors

#### Document Editor

* Fix getting parent cell in blocklevelstd
* Fix justify chinese text (#37659)
* Fix setting option Realtime collaboration changes to "ViewAll"
* Fix protected document window layout (#37658)
* Disable bookmarks in the document headers (bug #38957)
* Fix opening docx with track changes and math created by aspose
* Fix problem with reading the Id of a content control
* Fix crash in `CNumberingLvlLegacy.ReadFromBinary`
* Fix problem with selecting tables
* Fix the problem with replacing misspelled word
* Fix the critical issue with locking the document on the undo in the fast collaboration
* Fix lost `Hide Degree` menu entry for equations (bug #39135)
* Fix the problem when recalculating in co-editing
* Fix the problem with processing the pageDown button in co-editing
* Fix error while deleting table column (bug #39252)
* Fix problem with render while replacing text (bug #39269)
* Fix problem with saving/loading table state on undo/redo
* Fix showing charts added by macros (bug #39304)
* Fix the problem with calculating a large tables separated by columns
* Fix error after discarding changing font name in combo box
* Fix input of korean, chinese and japanese symbols in Content Control (bug #39724)
* Fix the problem with recalculating a document with large tables
* Fix the problem with accept/reject an uncalculated revision change
* Fix bug with recalculating a document when deleting a section
* Fix the problem with checking complex fields in selection
* Fix the problem with updating cursor in collaborative editing
* Fix bug with moving cursor through a table
* Fix bug with recalculating large tables
* Fix the problem with moving an image inside a large table
* Fix bug with accept/reject the change in review
* Fix the problem with updating current position in table after accepting changes
* Fix bug with special paste of paragraph with numbering
* Fix reading rtf comments
* Fix opening file with image in shape in rtf (bug #37902)

#### Spreadsheet Editor

* Fix enter formula with arrow keys and scroll
* Fix multiselect autofit column width. Autofit only exist columns (#37555)
* Fix formula dependency and file assemble after copying with drag and drop
* Fix out of memory error in case of insert rows in file with many columns
* Fix incorrect error for chart with empty dataset (#37762)
* Fix deleting comments (bug #37772)
* Fix check pane and opening some xlsx files (bug #38113)
* Fix hyphenation position for chinese symbols with wrap
* Fix missed french and spanish formulas
* Fix missed region formats
* Disable table settings when cell is edited
* Fix change active cell in selection across merge. Previously, passing
 through the first cell of the merge range, we fell into the merge range,
 even if it was not selected (through the selection of a row / column)
* Fix selection when selecting row/col/all
* Hide options for headings, gridlines, freeze panes in the viewer (bug #38033)
* Fix losing document after reopen xlsx file (bug #37892)
* Fix open file with unknown picture format
* Fix problems with multichart files (bug #37945, 37946)
* Fix crash on build file with comment changes
* Fix incorrect chart for area with autofilter (bug #39168)
* Fix incorrect select cells while changing formula by keyboard (bug #39181)
* Fix brower hangup in some file with formula (bug #39190)
* Fix incorrect display of doughnut chart with autofilter (bug #39200)
* Fix incorrect `IF` formula values (bug #39233)
* Fix problem with replace count (bug #39273)
* Fix error while copy deleted shape (bug #39312)
* Fix specific error while sorting (bug #39397)
* Fix undo for filter in specific files (bug #39402)
* Fix scroll to end of table (bug #21946)
* Fix sorting first row in some files (bug #39397)
* Fix sorting range if there is filtered data (bug #39410)
* Fix double columns borders (bug #39392)
* Fix rendering last rows in some files (bug #39394)
* Disable cell settings when editor is disconnected
* Fix print and calculate. Speed up prepare cache
* Fix scrolling issues in specific file (bug #39395)
* Fix issue with open only one SheetView to avoid property
  conflicts(tabSelected) (bug #39511)
* Fix freeze while cut paste several columns (bug #37965)
* Fix incorrect `sum` formula for copied sheet (bug #39548)
* Fix error while entering more data than cell width (bug #39623)
* Fix incorrect digit count while using `Decrease Decimal` (bug #39661)
* Fix opening file with 'si', 'formula' without 'ref'
* Fix opening specific file with chart (bug #39902)
* Fix error while copy specific sheet in file (bug #39921)

#### Presentation Editor

* Fix deleting placeholder text in strict co-edit (#37712)
* Fix duplicate comments in exported pptx (#37698)
* Fix specific error while opening empty presentation in comment mode (#37679)
* Fix copy-paste placeholder in fast coedit (bug #37922)
* Fix bug copy/paste slide with picture (bug #37928)
* Fix placeholder titles in Chinese (bug #37927)
* Fix specific error while opening some pptx (bug #39191)
* Fix problem with negative spacing
* Fix error while copy table (bug #39264)
* Fix opening specific ppt file (bug #39901)

#### Back-End

* Bump compatibilityMode setting. Prevent opening files in compatibility mode in
  Word 2016.
* Fix doc, rtf, xls users files
* Fix exporting current list of XLSX to csv (#37579)
* Fix opening specific pptx file (#37589, bug #39747, #39745)
* Fix save comments for presentation (undelete ms office)
* Fix opening specific RTF document (#37500)
* Fix slide theme for ODT export (#37740)
* Fix chart legend in ODS file (#37746)
* Set default value for math nodes with val attribute and COnOfftype
* Fix empty rtf (bug #39172)
* Fix opening some ods (bug #39192)
* graphics - metafile - fix convert to rastr on linux without set fonts
* PptxFormat - fix binary convert mathType version over 3.0
* Fix document structure for specific file (bug #39236)
* Fix opening in MS word some file (bug #39216)
* Fix opening specific docx file (bug #39248)
* Fix open some rtf files (bug #39315)
* Fix selecting row in pdf file (bug #39214)
* Fix crash on empty dash pen
* Fix loss of grouped shape in odt (bug #39467)
* Fix convert of wmf file (bug #39533)
* Fix bug with metadata in UTF16 format
* Fix convert of specific xls (bug #39541)
* OdfFormat - refactoring same auto shapes
* Fix convert vml -> drawing_ml
* Fix bug with calculating inverse matrix in PDF

## 5.1.27

### New features

#### All editors

* New `View Settings` menu in top right corner
* New selector for links type in Spreadsheet and Presentation Editor
* Ability to replace image via context menu (#11493)
* Update translations
* New help entries
* New `no squares` font engine, find best replacement font for `□` characters
* Ability to distribute data in tables
* Fully rewritten composite input for characters
* New header and background color
* Support of shape side panel for images
* Change table size by drag'n'drop
* New bullet list marker - `–`
* Increase supported document size (without media-content)
* New help entries
* Search in help

#### Document Editor

* Implement an East Asian script and line break in hieroglyphs ([sdkjs#300](https://github.com/ONLYOFFICE/sdkjs/pull/304))
* Add hotkey Ctrl+Shift+Num8 - show/hide non printable symbols
* Support of multi comments balloon (bug #37422)
* Ability to set Tab Leader symbols
* Support of Table of Contents
* New `Navigation` left sidebar
* New `Reference` tab
* Changes history in Strict Co-Edit
* Rename `Display Modes` entries for Track Changes
* File tab `Go to documents` opens in new tab
* Ability to set negative top and bottom page margin
* Copy paragraph style will not overwright custom run style
* Special paste of tables

#### Spreadsheet Editor

* Add French translation for formulas
* Ability to select Cell format via context menu (#16272)
* Custom user cell styles are now placed before default ones
* 8 new formulas: `F.TEST`, `FORECAST.ETS`, `FORECAST.ETS.CONFINT`,
`FORECAST.ETS.SEASONALITY`, `FORECAST.ETS.STAT`, `FORMULATEXT`,
`IFS`, `PDURATION`
* New `None` Table Template
* New regional presets - `Deutsch (Schweiz)`, `Español (México)`,
 `Nederlands (Nederland)`, `Slovenčina (Slovenská republika)`
* New date formats `yy/m/d`, `yy/mm/dd`, `yyyy/m/d`
* CSV preview before opening

#### Preseentation Editor

* Add hints to presentation themes (bug #21362)
* Special paste
* Presentation level comments

#### Back-End

* Update `icu` dependency from `5.5` to `5.8`
* Support a lot of features in xls format (macros, controls etc.)
* Speedup of opening ooxml files on 5-10%
* Better compatibility with OpenFormat, RTF
* Fix a lot of error in user-send files in all supported formats

### Fixes

#### All editors

* Fix crash on opening files with empty pie charts ([sdkjs#318](https://github.com/ONLYOFFICE/sdkjs/pull/318))
* Fix undo after copy paste in coedit (bug #37424)
* Fix problems with some thai symbols (bug #37446) ([sdkjs#297](https://github.com/ONLYOFFICE/sdkjs/pull/297))
* Hide empty width glyphs fonts in font picker
* Don't save changes for undo/redo in server build mode
* Change size of image pasted form html
* Fix problem in text selection with Shift
* Fix redundant symbol in cell after undo-redo (#37343)
* Fix problems with icons of some buttons
* Fix sync coedit button in top toolbar and menu (#37377)
* Fix toolbar icons problems

#### Document Editor

* Fix displaying table after html convert (#37472)
* Fix adding comment to whole doc (#37425, [DocumentServer#287](https://github.com/ONLYOFFICE/DocumentServer/issues/287))
  ([sdkjs#319](https://github.com/ONLYOFFICE/sdkjs/pull/319))
* Fix copy Rich Text Content from table (#37546) ([sdkjs#320](https://github.com/ONLYOFFICE/sdkjs/pull/320))
* Fix changing labels of Content Control ([sdkjs#296](https://github.com/ONLYOFFICE/sdkjs/pull/296))
* Fix search text in drawing formats ([sdkjs#292](https://github.com/ONLYOFFICE/sdkjs/pull/292))
* Fix problem with loading pdf renamed to docx ([sdkjs#295](https://github.com/ONLYOFFICE/sdkjs/pull/295))
* Fix right mouse button menu for TOC (#37241)
* Fix usage Clip ParaDrawing by line top and bottom
* Don't clip images in text arts
* Add vertical clip for inline drawing
* Fix problems in drawing inline objects
* Fix bug in calculation text clip rect in documents

#### Spreadsheet Editor

* Fix formula dependency and file assemble after add col/row ([sdkjs#312](https://github.com/ONLYOFFICE/sdkjs/pull/312))
* Fix opening specific xlsx file (#37515) ([sdkjs#316](https://github.com/ONLYOFFICE/sdkjs/pull/316))
* Fix open pivot tables with VALUES ([sdkjs#298](https://github.com/ONLYOFFICE/sdkjs/pull/298))
* Add `CONVERT`, `FTEST`, `HYPGEOM.DIST` formulas
* Add Spanish formula translations
* Fix right mouse button error (#37330)
* Fix inserting hieroglyphs from text editor (#37356)
* Fix bug with enter symbol point in formula autocomplete (#37300)
* Fix bug with enter symbol `_` or `\` in start formula autocomplete (bug #37354)
* Fix bug with enter Chinese numbers in formula autocomplete
* Fix sheet context menu visibility (#37307)
* Fix translations for formulas
* Fix inserting function in opened cell (#37348)
* Correct some formulas translations

#### Presentation Editor

* Fix hieroglyph problem in chart title (#37293)
* Fix chart title focus problem in coedit (#37295)
* Fix object selection problem in coedit (#37336)
* Clamp scroll_central position
* Bug with clearing cached canvas
* Fix bug in calculation of slide layout bounds

#### Back-end

* Fix doc users files with table ([core#71](https://github.com/ONLYOFFICE/core/pull/71))
* Fix opening docx, pptx, rtf, odf usersfiles ([core#75](https://github.com/ONLYOFFICE/core/pull/75))
  ([core#76](https://github.com/ONLYOFFICE/core/pull/76))
* Fix mac related build problems
* ppt - fix shape geometry in files from newest ms office
* Fix font generation
* Fix reopening files with macros (#37323)
* Fix opening some Docx user files
* Fix opening some XLS user files

## 4.8.7

### New features

#### All Editors

* Support for two-factor authentication
* Brazilian Portuguese as new interface languages

#### Spreadsheet Editors

* Add stirkeout, superscript and subscript in top toolbar (bug #26581)

### Fixes

#### All Editors

* Update translations

#### Document Editor

* Fix opening docx file with formula in MS Word (bug #36490)
* Fix JS error while inserting Spreadsheet cell with comment (bug #36506)
* Fix bug with inserting the content control in the math equation.
* Fix reset selection from object in header/footer after keyboard move

#### Spreadsheet Editors

* Fix wrong dependence in formula with 3D Ref after removing sheet
* Fix opening odt with chart
* Fix calculating sparkline in some case (bug #36603)
* Fix printing image outside of printed range (bug #36573)

#### Presentation Editor

* Fix shape blocking in coedit for users with different mode (bug #36435)
* Fix chart `Constant proportions` working only once (bug #36494)
* Fix error while inserting page number from Document Editor (bug #36508)
* Fix error while undo of table (bug #36515)

#### Conversion

* Fix some DOCX, DOC, RTF files from users
* Fix DOCX with MathType equations (bug #36524)

## 4.8.6

### New features

#### All Editors

* Preinstalled plugins set
* Support SSO authorization
* Czech and Slovak languages in interface
* Macros
* Support of fods, fodt, fodp formats

### Fixes

#### All editors

* Fix bug with images paths

#### Document Editor

* JS Error while inserting empty cell to chart title (bug #36441)
* Fix red cross for images in some situations
* Fix bug with creating several synchronize tips
* Fix line end in thumbnails
* Fix paste simple text to equations
* Fix cursor while rotating object (bug #36114)
* Fix opening some docx (bug #35307)
* Fix chart legend blocking in coedit (bug #35492)
* Fix problem with setting tab several time (bug #34923)
* Fix printing in Edge (bug #35323)
* Fix help for moving shape by pixel (bug #34983)
* Fix special paste in fast co-edit (bug #35310)
* Fix duplicates in strict mode after special paste (bug #35312)
* Fixed bug with moving cursor to the start of the document after removing
  content control.
* Fix minor problems with co-edit in real time (bug #35398, #35399, #35400)
* A lot of fixes in translations

#### Spreadsheet Editor

* Fix a.Se is not a function error while opening file (bug #36344)
* Fix error with merge table colors
* Fix merge cells after apply table template (bug #36405)
* Fix JS error for some pivot table styles (bug #36290)
* Check xfIndexNumber when merging styles to avoid errors with column styles
* Fix conditional formatting while changing cell values (bug #36253)
* Fix change shape size by yellow markers (bug #35451)
* Fix case sensitive VLOOKUP and HLOOKUP (bug #35528, DocumentServer#140)
* Fix box for Show empty cells as in Russian (bug #35299)
* Fix sparkline type in setting window (bug #35296)
* Fix error in conditional formatting with formula and offset (duplicate
  variable) (bug #35334)
* Fix error in SEARCH formula (bug #35340)
* Fix freeze pane shadow not hiding (bug #35359)
* Fix showing hidden objects
* Fix VLOOKUP format cell
* A lot of fixes in translations

#### Presentation Editor

* Check buttons layout in reporter mode
* Disable scroll to target in selectwheel (empty selection)
* Fix applying image as background for several slides (bug #36399)
* Fix mouse slide scroll without change zoom (bug #28096)
* Don't disable prev-next buttons for slide demonstration
* Fix presentation demonstration: start from beginning
* Fix notes scroll
* Fix insert text operation duration (bug 36208)
* Fix browser zoom problem with reported pointer
* Fix bug with position of hyperlink tooltip and slide num tooltip
* Fix slide resize bug
* Fix search in text in placeholder (bug #36133)
* Fix layout in reported mode
* Fix js error in Tables_test.pptx (bug #17147)
* Fix comment reply duplication (bug #35408)
* Fix bug with drag-and-drop chart into title
* Fix changing presentation language if no shape selected (bug #35231)
* Fix columns in placeholder (bug #35074)
* Fix connector losing shape after moving shape in group (bug #35317)
* Fix hidden markers for connector on chart and image (bug #35300)
* Fix cell link after copy paste (bug #35362, DocumentServer#122)
* A lot of fixes in translations

#### Plugins

* Fix crash on unknown ole-object resize
* Fix problems with scroll

#### Conversion

* Fix colors schemes for table cells (bug #36322)
* Fix problem with image in footnote (bug #36380)
* Fix saving some files to odt (bug #35389)
* Fix custom shape with connectors in xls
* Fix margins in ods
* Fix convert named range with formulas in ods
* Fix audio wav files in pptx
* Fix old standard ole in pptx

## 4.4.1

### New features

#### Document Editor

* Special Paste
* Rich text content support
* Translates for Paragraph Styles
* View mode with comments
* Option to hide solved comments
* Ability to specify custom columns

#### Spreadsheet Editor

* Formulas with conditional formatting
* Ability to specify custom delimiter for CSV import\export
* Added `ACOT`, `ACOTH`, `ARABIC`, `BASE`, `BETA.DIST`, `BETA.INV`, `BETADIST`,
  `BINOM.DIST`, `BINOM.INV`, `CEILING.MATH`, `CEILING.PRECISE`, `CHIDIST`,
  `CHIINV`, `CHISQ.DIST`, `CHISQ.DIST.RT`, `CHISQ.INV`, `CHISQ.INV.RT`,
  `COMBINA`, `CONCAT`, `CONFIDENCE.NORM`, `CONFIDENCE.T`, `COT`, `COTH`, `CSC`,
  `CSCH`, `DECIMAL`, `EXPON.DIST`, `F.DIST`, `F.DIST.RT`, `F.INV`, `F.INV.RT`,
  `FDIST`, `FINV`, `FLOOR.MATH`, `FLOOR.PRECISE`, `GAMMA`, `GAMMA.DIST`,
  `GAMMA.INV`, `GAMMA.PRECISE`, `GAMMADIST`, `GAMMAINV`, `GAUSS`, `IFNA`,
  `IMCOSH`, `IMCOT`, `IMCSC`, `IMCSCH`, `IMSEC`, `IMSECH`, `IMSINH`, `IMTAN`,
  `ISO.CEILING`, `LOGNORM.DIST`, `LOGNORM.INV`, `NUMBERVALUE`, `PERCENTILE.EXC`,
  `PERCENTILE.INC`, `PERCENTRANK.EXC`, `PERCENTRANK.INC`, `RANK`, `RANK.AVG`,
  `RANK.EQ`, `SEC`, `SECH`, `T.DIST`, `T.DIST.2T`, `T.DIST.RT`, `T.INV`,
  `T.INV.2T`, `TDIST`, `TINV`, `XOR` functions
* Exclude hidden rows from copy, autofill, formatting etc...
* Update active cell color
* Frozen pane now with shadow
* Translates for cell styles
* Search and replace by select
* Option to hide solved comments
* Ability to specify bullets and numbering for text in shape.
* Ability to specify columns for Text Areas
* Ability to add the connectors for the shapes
* Support `Shift+Delete`, `Ctrl+Insert` and `Shift+Insert` for cut/paste

#### Presentation Editor

* Ability to connect shapes via lines
* Ability to specify columns for Text Areas
* Ability to create bullet and number lists in the shapes
* Spellcheker
* Ability to download presentation as ODP

#### Plugins

* New type for plugin window (without borders, shadows, buttons)

#### Convertion

* Speedup for opening ooxml: windows 200%, linux 20%
* Better converting from/to RTF
* Better support of password protected ooxml, binary ms
* Support of password protected ppt

### Fixes

#### Spreadsheet Editor

* Fix duplicate text after carriage return [DocumentServer#109](https://github.com/ONLYOFFICE/DocumentServer/issues/109)

## 4.3.2

### New Features

#### Editors

* Full support of high-dpi monitors
* Ability to set alternative text for shapes

#### Document Editor

* Undo in Fast co-edit
* Do not hide `All changes saved` in bottom toolbar
* Adding and editing Footnotes
* New languages for spellchecker (43 in total)

#### Spreadsheet Editor

* Support `AVERAGEIFS`, `COUNTIFS`, `SUMIFS` formulas
* Formulas refactoring and improvements
* Totally new Cell Format window with more options
* Sort options window while sorting ranges
* Added direction of sort on filter buttons
* Added filter condition at statistical information
* Added special paste feature
* Added support of surface chart
* New cell borders styles (11 in total)

#### Presentation Editor

* Undo in Fast co-edit

#### Convertion

* Optimization and speed-up
* Better support of all formats, including (but not limited to):

##### DOC

* Background page

##### XLS

* Data validation
* Decryptor

##### ODF

* Global settings for documents
* SVG refactor
* Background page (image, pattern, gradient)
* Convert smart art
* Sheet/Workbook views
* Support convert OLE objects (and other embedded)

##### RTF

* Generate replacement text hyperlink if absent
* Office digital signatures
* Extended drawings
* Custom shapes
* Text in drawing shapes

### Fixes

#### Document Editor

* Fixed an issue with drag-n-drop a table inside a footnote (bug #33548)
* Fixed an issue with crop of shape group (bug #33110)

#### Spreadsheet Editor

* Fixed an issue with absolute reference when inserting a new row (ONLYOFFICE/DocumentServer#41)
* Fixed an issue with onDocumentStateChange event (ONLYOFFICE/DocumentServer#88)
* Fixed an issue with formulas translation (ONLYOFFICE/DesktopEditors#23)
* Fixed an issue with password-protected xlsx (ONLYOFFICE/DesktopEditors#24)
* Fixed an issue with non-breaking space (ONLYOFFICE/DesktopEditors#26)
* Fixed an issue with AVERAGEA formula with text format
* Fixed an issue with broken workbook after list copy (bug #33588)
* Fixed an issue with formula recalculation by F4 hotkey (bug #32901)
* Fixed an issue with SUMIFS formula (bug #33602)
* Fixed an issue with inserting image size (bug #33604)
* Fixed an issue with zero values sparklines (bug #33612)
* Fixed an issue with changing number format while changing regional format
  (bug #31395)
* Fixed an issue with replacing formula delimiters (bug #33608)
* Fixed an issue with cell size while drag'n'drop (bug #33607)
* Fixed an issue with cursor size in @2x (bug #33606)
* Fix broken files if changing style of unsupported charts (bug #34650)
* Fix stack error while copying a big array of formula data
* Fix rendering 3d diagram in small area (bug #34632)
* Fix change chart's range while applying preset

## 4.2.2

### Fixes

#### All Editors

* Do not perform save if there is no changes to save
* Fix a rare problem with saving file with specific type of Chart
* Fix problems with copy-paste

#### Document Editor

* Fix problem with losing changes while several users enter text at same time
  (bug #33726)
* Fix bug with positioning of cursor after function InsertContent.

#### Spreadsheet Editor

* Fix wrong order of elements in equations (bug #34029)
* Fix entering symbols with diacritical sign (bug #33908)
* Fix horizontal scroll by trackpad (bug #27197)
* Fix assembling files with Ranges in rare cases
* Fix convert xlsx to csv
* Fix `Match` formula return value in some cases (bug #33735)

#### Presentation Editor

* Fix a problem with saving file with notes, copied from Document Editor
* Fix a problem with saving file with chart, copied from Presentation Editor

## 4.2.1

### New Features

#### All Editors

* Ability to set dash type for shapes
* Better support of HiDPI systems

#### Document Editor

* Ability to open and edit Footnotes
* Ability to insert number of pages in document
* Redone Version History. Ability to hide minor features.

#### Spreadsheet Editor

* Add ability to insert Equations in Spreadsheet Editor
* Ability to open and edit Sparklines
* Add new formula `SUMIFS`
* Ability to select data from drop-down menu in context menu
* Add multiselect support
* Add rotation of 3D Charts
* Update and improve visual styles for all chart types
* Bring back `Freeze Panes` in `View Settings` menu
* New algorithm for calculating cell height

#### Presentation Editor

* Add ability to insert Equations in Presentation Editor

### Fixes

#### Document Editor

* Fix broken `Insert number of page` button
* Fix problem with duplicate of last hieroglyph
* Fix problem with changing chart type from 2D to 3D

#### Spreadsheet Editor

* Fix problem with empty cell while changing sparklines

#### x2t

* Improve compatibility with `doc` format
