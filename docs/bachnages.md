From the Course Catalogue screen you already sent, though, I’d fix these before delivery:

Use American English throughout the app
Course catalogue → Course catalog
programme → program
Rewrite the description under Course Catalog
Current:
Every course the college teaches. A semester can only require a course that exists here, so this is where a new programme starts.

I’d change it to:
All courses offered by the college. Courses must be added here before they can be assigned to a semester.

Rewrite the count
Current:
10 of 10 academic, 17 in the catalogue

 

This sounds awkward. Better:
10 academic courses · 17 total courses

Consider changing “New course” to “Add course”
“Add course” is a little clearer as an action button, especially if the rest of the app uses Add student, Add cohort, etc.
Clarify “Used in”
Tags such as ADN 1, PN 1, TR 2 may make sense to Betty, but I’d make sure either:
users clearly know what those abbreviations mean, or
hovering/clicking shows the full program/semester name.
Check whether “Weekly” is redundant
Since the section already says Contact hours per week, the final column being called Weekly could be confusing. If it represents the total, I’d label it:
Total
So the headings become:
Theory | Lab | Clinical | Total
Jessica Mobley
Yesterday 22:03
Cohorts Page: 

 

Must fix / verify
The graduation summary at the top looks duplicated
Right now it says something like:
1 graduate in May · 2 graduate in December · 1 graduate in May · 1 graduate in December

That’s confusing because May and December repeat with no year or program context. I’d either consolidate it:
Upcoming graduations: 2 cohorts in May · 3 cohorts in December

Or, if these represent different years/programs, explicitly label them.
“1 graduate / 2 graduate” is grammatically awkward
If these are cohorts:
1 cohort graduates in May · 2 cohorts graduate in December

If these are students:
1 graduate in May · 2 graduates in December

The second summary line needs context
Current:
Traditional ADN 78/102 · Mobility ADN 43/55 · Aggregate ADN 121/157

The numbers don’t tell the user what they represent. Better:
Traditional ADN: 78 of 102 students · Mobility ADN: 43 of 55 students · Total ADN: 121 of 157 students

I’d also use Total ADN instead of Aggregate ADN unless “Aggregate” is terminology Betty specifically uses.
Graduated cohorts showing headcount = 0 looks wrong
This is the biggest data item I would have the team verify.
For both graduated cohorts, the page shows:
0 graduated of 0

Remove “which is the client's own rule”
The note at the bottom currently says:
Students who joined later by reinstatement are excluded, which is the client's own rule.

 

That sounds like internal development language and should not be visible to Betty/end users.
I’d change the whole note to:
Completion rate = graduates from the original cohort intake ÷ census-date headcount. Students reinstated after the census date are excluded.

Even better: put this behind an ⓘ info icon beside “Completion” instead of displaying a long sentence underneath the table.
 

   

 

Jessica Mobley
Yesterday 22:22
Must fix / verify
“In exception” sounds awkward
You currently have:
26 in exception

I’d change that to:
26 with exceptions

And the tab could be:
Exceptions 26

 

or
With exceptions 26

Use “Program,” not “Programme”
Since this is a U.S. nursing application:
PROGRAMME → PROGRAM
Programme filter → Program
“Not studying” does not sound natural for this audience
I would change the tab to something like:
Not enrolled

 

or
Inactive

“Withdrew” should probably be “Withdrawn”
Since this is a status, I’d use:
Withdrawn

rather than:
Withdrew

Wording / UX cleanup
The summary at the top leaves out “Not studying”
Current:
173 active · 26 in exception · 39 graduated

But you also have 26 Not studying.
I’d either include all four:
173 active · 26 with exceptions · 39 graduated · 26 not enrolled

Or remove the summary entirely since the tabs already show the same counts.
   

 
Jessica Mobley
Yesterday 22:33
For the Add Student page 

Must fix / verify
“Programme” → “Program” everywhere
“Filter cohorts by programme” → Filter cohorts by program
“All programmes” → All programs
Update “Not studying” here too
The right-side panel says:
They will appear under the roster’s Not studying tab

Since we already flagged that terminology, this needs to match whatever you choose on the Students page, such as Not enrolled or Inactive.
Verify that first name is truly optional
It currently says:
Given name is optional; surname is required.

For student records, having no first name feels unusual. If that is an actual client requirement, fine. If not, I would make First name and Last name required.
Use U.S. terminology: “First name / Last name”
Instead of:
Given name
Surname
First name
Last name
The right-side “This student will be / New student” card is awkward
I’d simplify this to:
Student status
Not yet assigned to a cohort
Then:
This student will remain unassigned until they are added to a cohort.

“This student will be New student” doesn’t really give the user useful information.
Student number helper text could be clearer
Current:
Six digits. No two students can share one.

Better:
Must be 6 digits and unique to each student.

Wording cleanup
Contact section
Current:
Optional. Used to reach them after they graduate, for the six-month employment survey.

Better:
Optional. Used for post-graduation communication, including the six-month employment survey.

 

And instead of:
Their own email, not the college one — that stops working when they leave.

Use:
Enter the student’s personal email address rather than their college email.

Placement description
Current:
Optional — a student can be created with no cohort at all and placed later.

Better:
Cohort assignment is optional. Students can be assigned to a cohort later.

Cohort dropdown wording
Current:
Not placed yet / admitted, awaiting a cohort

 

Not yet assigned to a cohort

 

Bottom message
   Current:

A surname and a student number are needed.

   Better:

Last name and student number are required.

   That also keeps terminology consistent with the fields.

 


Last read
Jessica Mobley
Yesterday 23:59
Setup: Programs page 

 

explain all the 0 on this page I do not understand. 

 

the description under Programs is awkward
Current:

What the college teaches, and how long each one takes. Everything else in the product is measured against these.

change it to:

Programs offered by the college, including their semester structure, courses, and credit requirements.

“2 ever / 4 ever / 3 ever” does not read naturally
Under In Progress, it shows things like:
2
2 ever

I’m assuming the top number means currently active cohorts and “ever” means historical total. That wording is confusing.
Better options:
2 active / 2 total
2 current / 2 total
PN Traditional looks incomplete beyond the 574-semester issue
It shows:
Courses: —
Credits: —
In Progress: 1
Students: —
Wording / UX improvements
“New program” vs. “Create program”
Since Cohorts uses Create cohort, you may want:
Create program

That would make the action terminology more consistent.
Semester boxes need some explanation
For example, ADN Traditional shows:
3 | 4 | 3 | 2 | 2

 

I’m assuming those numbers represent the number of courses in each semester. That isn’t obvious.
I’d either add a tooltip or label such as:
Courses per semester

Otherwise Betty may reasonably ask, “What do the 3, 4, 3, 2, 2 mean?”
Make sure the semester count matches the boxes
ADN Mobility:
three boxes
says 3 semesters ✅
five boxes
says 5 semesters ✅
three boxes
says 3 semesters ✅
has context menu
