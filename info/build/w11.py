# W11 Object-oriented programming. Charger loan, museum guide, Campus Cart, stationery.

M("w11", "trace-rules",
  "What happens on a rejected charger request?",
  ["A reason is returned; no loan is created and the charger state does not change", "A loan is created but marked rejected", "The charger is set to On Loan anyway", "The battery is reset to 0"],
  "A reason is returned; no loan is created and the charger state does not change",
  "A failed request changes no stored state.",
  "Approve only if the charger is Available and the battery is at least 50%. Success creates a loan and marks the charger On Loan.",
  "OOP study notes, section 1",
  "C13 at 20% is rejected. C12 already On Loan is rejected.")

M("w11", "oop-model",
  "What is an algorithm?",
  ["A finite, ordered set of steps that transforms inputs into an outcome", "A programming language", "A picture of the screens", "A list of bugs"],
  "A finite, ordered set of steps that transforms inputs into an outcome",
  "An algorithm is a finite ordered procedure.",
  "Pseudocode describes the logic without committing to one language’s syntax. Source code implements the plan.",
  "Prof study notes, W11 p.8",
  "The charger steps find the charger, check the conditions, and only then change state.")

M("w11", "oop-model",
  "What is pseudocode?",
  ["A readable plan of the logic that is not bound to one language", "Code that the notes say runs by itself", "A database table", "A passed test"],
  "A readable plan of the logic that is not bound to one language",
  "Pseudocode describes the logic without a language’s syntax. It does not run by itself.",
  "Source code is the implementation. A diagram or pseudocode does not run by itself.",
  "OOP study notes, section 2",
  "The plan can say IF both conditions pass THEN approve ELSE reject.")

M("w11", "oop-model",
  "Which statement about pseudocode is correct?",
  ["It does not run by itself; source code implements it", "It runs faster than source code", "It is a Python-only feature", "It replaces testing"],
  "It does not run by itself; source code implements it",
  "Pseudocode is a plan. Source code is what implements that plan in a language.",
  "Testing compares observed behaviour with the requirement.",
  "OOP study notes, section 2",
  "The design may need revision when a test reveals a missing rule.")

M("w11", "trace-rules",
  "What is the safe order in the charger algorithm?",
  ["Check all preconditions before changing stored state", "Change the state first, then check", "Create the loan, then check the battery", "Skip checks when the student is in a hurry"],
  "Check all preconditions before changing stored state",
  "No loan or charger change occurs before all checks pass.",
  "Both conditions must hold: Available, and battery at least 50%.",
  "OOP study notes, section 3",
  "A rejection preserves the initial stored state.")

M("w11", "trace-rules",
  "C13 is Available with 20% battery. What happens?",
  ["Reject; no loan and no status change", "Approve, because a charger exists", "Approve but shorten the loan", "Set the status to On Loan only"],
  "Reject; no loan and no status change",
  "20% is below 50%, so the battery condition fails.",
  "Failure creates no loan and changes no charger state.",
  "OOP study notes, section 3",
  "C14 at exactly 50% is approved, because “at least” includes 50.")

M("w11", "trace-rules",
  "C12 has 80% battery but is already On Loan. What happens?",
  ["Reject; no new active loan", "Approve a second loan because the battery is high", "Approve and cancel the first loan", "Set the battery to 50%"],
  "Reject; no new active loan",
  "Availability fails. One charger cannot have two active loans.",
  "A high battery does not override the On Loan status.",
  "OOP study notes, section 3",
  "The invariant is no charger has more than one active loan.")

M("w11", "oop-model",
  "In the charger model, “battery is 80%” is:",
  ["A value of an attribute, not a separate object", "A separate class called Battery", "A method", "A test case"],
  "A value of an attribute, not a separate object",
  "Battery percentage is an attribute of the charger in this model.",
  "Charger is the class. C12 is an object. batteryPercent is an attribute. isReady() or loanOut() is a method.",
  "OOP study notes, section 4",
  "Start time and due time are also attributes, not domain objects, in this small model.")

M("w11", "oop-model",
  "Why is there no separate Student class in the small charger model?",
  ["studentId can be stored on the loan unless a requirement needs student state or behaviour", "Students are not allowed to borrow chargers", "Student is a method name", "Every model must avoid people"],
  "studentId can be stored on the loan unless a requirement needs student state or behaviour",
  "A separate class is justified when the noun needs its own state or behaviour.",
  "Underline nouns, then keep those with identity, state, lifecycle, or behaviour.",
  "OOP study notes, section 4",
  "Charger and Loan are the domain classes in this example.")

M("w11", "oop-model",
  "How do you decide which nouns become classes?",
  ["Ask which nouns have identity, state, lifecycle, or behaviour", "Make every noun a class", "Only verbs become classes", "Pick the longest nouns"],
  "Ask which nouns have identity, state, lifecycle, or behaviour",
  "Battery percentage and due time stay attributes in this model.",
  "Charger and Loan have records of their own. A student id can be a field.",
  "OOP study notes, section 4",
  "The same noun test is used for Shift and Sensor in the languages notes.")

M("w11", "oop-model",
  "Does an underscore at the start of a Python field name enforce privacy?",
  ["No. A naming convention alone does not enforce privacy", "Yes. It makes the field fully private in every language", "Yes, but only inside a loop", "It deletes the field"],
  "No. A naming convention alone does not enforce privacy",
  "Encapsulation is grouping state with the operations that control it, not a punctuation mark.",
  "Access control differs by language. The notes say an underscore is not, by itself, enforced privacy.",
  "OOP study notes, section 5",
  "loanOut() should check the rules before it changes status.")

M("w11", "trace-rules",
  "Which relationship is correct for chargers and loans?",
  ["One charger can appear in many historical loans, but only one active loan at a time", "One charger can have many active loans", "A loan holds many chargers at once in this model", "Chargers and loans are unrelated"],
  "One charger can appear in many historical loans, but only one active loan at a time",
  "History does not justify a second simultaneous loan.",
  "The loan stores the charger id. Create the loan and update the charger together after validation.",
  "OOP lecture, slide 12",
  "The museum guide has the same shape: many past records, at most one active lending record.")

M("w11", "testing",
  "Which list gives the four parts of a test case?",
  ["Initial state, input, expected outcome, and observed outcome", "Class, object, method, and attribute", "Issue, branch, commit, and merge", "Plan, inspect, improve, and release"],
  "Initial state, input, expected outcome, and observed outcome",
  "A test case records the start, the input, what you expected, and what you observed.",
  "Write the expected result before you run the test.",
  "Prof study notes, W11 p.9",
  "A defect is a mismatch with the agreed requirement.")

M("w11", "testing",
  "What is a defect?",
  ["Observed behaviour that violates the agreed requirement", "Any test that passes", "A new feature request", "A kind of class"],
  "Observed behaviour that violates the agreed requirement",
  "A defect is a mismatch with the agreed requirement, not merely a surprise.",
  "After a repair, repeat the case that exposed the defect. That repeat is a regression test.",
  "OOP study notes, section 6",
  "Passing selected tests is evidence for those cases, not proof of every behaviour.")

M("w11", "testing",
  "What does testing give you?",
  ["Evidence for the cases you exercised, not proof that every behaviour is correct", "Proof that all behaviours are correct", "A guarantee there are no defects", "Nothing, because expected results are optional"],
  "Evidence for the cases you exercised, not proof that every behaviour is correct",
  "Testing does not prove every possible behaviour.",
  "Record initial state, input, expected outcome, and observed outcome.",
  "OOP study notes, section 6",
  "A boundary case and an integration case reveal different things.")

M("w11", "history-price",
  "Why does Campus Cart recheck stock at checkout?",
  ["Stock can change after an item was added to the cart", "Because adding an item already reserved the stock", "Because the price is always zero", "To skip the Order"],
  "Stock can change after an item was added to the cart",
  "Adding an item checks quantity and current stock but does not reserve stock.",
  "An earlier check does not guarantee that checkout can succeed.",
  "OOP study notes, section 7",
  "The stationery request uses the same rule: check quantity, do not reserve, revalidate at completion.")

M("w11", "history-price",
  "Why does an OrderLine store the unit price at purchase time?",
  ["So a later catalogue price change does not silently change the old order", "Because Product has no price", "To reserve stock", "So the cart can be deleted"],
  "So a later catalogue price change does not silently change the old order",
  "The purchase keeps the historical price. The catalogue keeps the current price.",
  "Three folders at CAD 4 remain CAD 4 each, CAD 12 total, after the catalogue becomes CAD 5.",
  "Prof study notes, W11 p.10",
  "Ask which object owns the present price and which record must keep the earlier price.",
  "price", "current-historical")

M("w11", "history-price",
  "In Campus Cart, what is true about Product stock?",
  ["It is never negative", "It can go negative after a failed checkout", "It is reserved when you add to the cart", "It is stored only on the cart line"],
  "It is never negative",
  "Stock quantity is never negative.",
  "A failed checkout creates no Order and changes no stock.",
  "OOP study notes, section 7",
  "CartLine quantity must be positive.")

M("w11", "history-price",
  "Which is out of scope in the Campus Cart case?",
  ["Payment and delivery", "Stock checks", "Cart line quantities", "Creating an Order on success"],
  "Payment and delivery",
  "The notes put payment and delivery out of scope.",
  "In scope: product, cart, stock recheck, order, and the price at purchase.",
  "OOP study notes, section 7",
  "Do not invent a payment rule for this case.")

M("w11", "testing",
  "When should you write a test case’s expected result?",
  ["Before running the test", "After seeing the observed result", "Only if the test fails", "Never"],
  "Before running the test",
  "Write the expected result before you run the case.",
  "Then record the observed outcome and compare.",
  "Prof study notes, W11 p.9",
  "Changing the expected result to match a surprise hides a defect.")

M("w11", "trace-rules",
  "Audio guide M8 has many past lending records, and one loan is still active. A second loan is requested. What is true?",
  ["A history of valid past use does not justify a second simultaneous loan", "Past records allow two active loans", "The request is approved whenever the charge is high", "The oldest record is deleted to make room"],
  "A history of valid past use does not justify a second simultaneous loan",
  "One guide may have many past lending records and at most one active record.",
  "If M8 is already In Use, the same charge does not permit another active lending record.",
  "Prof study notes, W11 p.9",
  "Identify the failed condition before you predict a state change.")

M("w11", "trace-rules",
  "A museum lending request fails a condition. What changes?",
  ["Neither the lending record nor the guide", "A lending record is created and marked failed", "The guide changes to In Use", "The charge is set to 60%"],
  "Neither the lending record nor the guide",
  "A failed request changes neither record nor guide.",
  "A rejection should preserve the initial stored state.",
  "Prof study notes, W11 p.8",
  "Success creates a LendingRecord and sets the guide to In Use together.")

M("w11", "testing",
  "While testing the 60% charge threshold, what should you do with the other conditions?",
  ["Keep them valid, so only the threshold decides the result", "Make all of them fail at the same time", "Ignore availability", "Change them randomly"],
  "Keep them valid, so only the threshold decides the result",
  "Isolate the condition you are testing.",
  "Compare 59%, 60%, and a clearly sufficient value. Then vary availability separately.",
  "Prof study notes, W11 p.8",
  "59 fails the charge rule. 60 meets “at least 60%” if the guide is available.")

M("w11", "trace-rules",
  "Which values best test the museum’s 60% threshold?",
  ["59%, 60%, and a clearly sufficient value such as 68%", "Only 100%", "10%, 20%, and 30% only", "60% and nothing else"],
  "59%, 60%, and a clearly sufficient value such as 68%",
  "Test just below the limit, on the limit, and clearly above it.",
  "The charger case uses the same idea at 50%: 49% rejects, 50% and 80% can approve when the charger is available.",
  "Prof study notes, W11 p.8",
  "Keep availability valid while you test the charge numbers.")

M("w11", "history-price",
  "Adding an item to a stationery request does what to stock?",
  ["Checks the available quantity but reserves nothing", "Reduces stock immediately", "Reserves the stock until completion", "Creates a Purchase"],
  "Checks the available quantity but reserves nothing",
  "An earlier check does not reserve the items.",
  "Stock can change before completion, so the whole request is checked again.",
  "Prof study notes, W11 p.10",
  "Completion is all-or-nothing.")

M("w11", "history-price",
  "In the stationery system, which object owns the current catalogue price?",
  ["SupplyItem", "Purchase", "PurchaseEntry", "RequestEntry"],
  "SupplyItem",
  "SupplyItem holds the current price and stock. PurchaseEntry holds the unit price at completion.",
  "The current catalogue can become CAD 5 while a completed purchase still shows CAD 4.",
  "Prof study notes, W11 p.10",
  "RequestEntry holds an item reference and a positive quantity. It is not the historical price.",
  "price", "current-historical")

M("w11", "history-price",
  "A purchase recorded 3 folders at CAD 4 each. The catalogue later becomes CAD 5. What does the completed purchase show?",
  ["Still CAD 4 per folder, CAD 12 total", "CAD 5 per folder, CAD 15 total", "CAD 4.50 per folder", "The purchase is deleted"],
  "Still CAD 4 per folder, CAD 12 total",
  "The purchase keeps the price at completion.",
  "3 times CAD 4 is CAD 12. The later catalogue price does not rewrite that record.",
  "Prof study notes, W11 p.10",
  "The same idea applies to the quantity originally purchased: the historical record keeps it.",
  "price", "current-historical")

M("w11", "trace-rules",
  "Guide M8 is available at 68% charge. The rule needs availability and at least 60%. What happens?",
  ["A LendingRecord is created and M8 changes to In Use", "Rejected, because 68% is below 60%", "Approved, but M8 stays Available", "Rejected because M8 might have past records"],
  "A LendingRecord is created and M8 changes to In Use",
  "Both conditions hold, so the successful changes are applied together.",
  "68% is above 60%, and the guide is available. Past records do not block a new loan when none is active.",
  "Prof study notes, W11 p.8",
  "If M8 were already In Use, the same 68% would not allow another active record.")

M("w11", "trace-rules",
  "M8 is already In Use at 68% charge. Another request arrives. What happens?",
  ["Rejected; no second active lending record and no change", "Approved, because 68% is above 60%", "Approved, and the old record is closed automatically", "Rejected, and M8 becomes Available"],
  "Rejected; no second active lending record and no change",
  "Availability fails. Charge is not the deciding rule in this start state.",
  "Write the start state first: already In Use. Then apply every condition.",
  "Prof study notes, W11 p.8",
  "A rejection preserves the initial stored state.")

M("w11", "oop-model",
  "Which statement describes encapsulation in the museum example?",
  ["The lending operation enforces availability and charge before it changes status", "Any code may set the status with no check", "The guide’s sticker colour must be stored", "Every class must be in one file"],
  "The lending operation enforces availability and charge before it changes status",
  "Encapsulation groups state with the operations that control valid changes.",
  "Abstraction is the separate choice to keep guide id, charge, and status, and to leave out a decorative sticker unless a requirement uses it.",
  "Prof study notes, W11 p.9",
  "The invariant is that one resource cannot have two active lending records.",
  "", "encapsulation-abstraction")

M("w11", "oop-model",
  "A guide has a decorative sticker. Should this lending model store it?",
  ["No, unless a requirement uses it", "Yes, every visible detail must be stored", "Yes, because it is an invariant", "Only as a method called sticker()"],
  "No, unless a requirement uses it",
  "Abstraction selects information relevant to the task.",
  "Guide id, charge, and status matter. A sticker does not, unless a requirement uses it.",
  "Prof study notes, W11 p.9",
  "The charger notes omit sticker colour and desk-drawer location for the same reason.",
  "", "encapsulation-abstraction")

M("w11", "history-price",
  "At stationery completion, one entry fails the stock check. What happens?",
  ["No purchase is recorded and no stock changes", "Only the passing entries are purchased", "The purchase is recorded without prices", "Stock goes negative for the failed entry"],
  "No purchase is recorded and no stock changes",
  "Completion is all-or-nothing.",
  "Validate every entry before recording the purchase and reducing stock. If one entry fails, leave all stored stock and purchase records unchanged.",
  "Prof study notes, W11 p.10",
  "Campus Cart checkout uses the same rule: one failed line means no Order and no stock change.")

M("w11", "testing",
  "C14 is Available with exactly 50% battery. What happens?",
  ["Approve, because at least 50% includes 50", "Reject, because the boundary never passes", "Approve only if a second charger is free", "Create a loan but leave the status Available"],
  "Approve, because at least 50% includes 50",
  "“At least 50%” includes the boundary value 50.",
  "Below the boundary, 49% or 20%, rejects when you are testing the battery rule.",
  "OOP lecture, slides 14 and 19",
  "The museum boundary is 60, not 50. Read the rule in the question.")

M("w11", "oop-model",
  "Which statement about class and object is correct?",
  ["Charger is a class; C12 is an object", "C12 is the class; Charger is one loan", "batteryPercent is a class", "loanOut() is an object"],
  "Charger is a class; C12 is an object",
  "A class describes a kind of entity. An object is a concrete instance with its own values.",
  "AudioGuide is a class and M8 is an object in the museum example.",
  "OOP lecture, slides 7 and 8",
  "chargePercent is an attribute. canLend() is a method.",
  "class-object", "class-object")

M("w11", "oop-model",
  "What is encapsulation?",
  ["Grouping state with the operations that control valid changes", "Leaving out sticker colour", "Writing the expected result after the run", "A pull request"],
  "Grouping state with the operations that control valid changes",
  "Encapsulation keeps the rule next to the state it protects.",
  "Abstraction is the separate idea: include what the task needs and leave out the rest.",
  "Prof study notes, W11 p.9",
  "loanOut() checks availability and battery before status changes.",
  "", "encapsulation-abstraction")

M("w11", "history-price",
  "In Campus Cart, what happens to stock when a customer adds an item to the cart?",
  ["Nothing is reserved; stock is only checked", "Stock is reduced immediately", "An Order is created", "The price is frozen at that moment"],
  "Nothing is reserved; stock is only checked",
  "The cart is an intention until a successful checkout.",
  "Checkout rechecks every line. Only success creates the Order, records the price at purchase, and reduces stock.",
  "OOP study notes, sections 7 and 8",
  "The price frozen on the order is the checkout price, not the moment the item entered the cart.")

M("w11", "history-price",
  "A checkout has three lines and one line fails the stock check. What happens?",
  ["No Order is created and no stock changes", "The two good lines are ordered", "Stock goes negative for the failed line", "An Order is created with no prices"],
  "No Order is created and no stock changes",
  "Checkout is all-or-nothing.",
  "Verify all lines before making any stock or Order change.",
  "OOP study notes, section 7",
  "The stationery completion rule is the same shape.")

M("w11", "testing",
  "Which test focuses on one method in isolation?",
  ["Unit test", "Integration test", "Regression test", "A Sprint Review"],
  "Unit test",
  "A unit test focuses on one method. An integration test checks several cooperating parts.",
  "Charger.isReady() at 49%, 50%, and 80% is the unit example. A loan record and charger status together are the integration example.",
  "OOP lecture, slide 15",
  "A regression test repeats a previously failing case after the repair.",
  "", "unit-integration")

M("w11", "testing",
  "Which test repeats a previously failing case after the repair?",
  ["Regression test", "A brand-new boundary that was never run", "Unit test of an unrelated method only", "Integration test that skips the old case"],
  "Regression test",
  "Regression repeats the case that exposed the defect, after the fix.",
  "A boundary test uses values at and near a decision limit. That is a different purpose.",
  "Prof study notes, W11 p.9",
  "Passing the new run is evidence for that case, not proof of every behaviour.",
  "", "boundary-regression")

M("w11", "trace-rules",
  "The museum rule says at least 60% and available. An available guide is at 59%. What should you predict?",
  ["Reject, and change neither the guide nor the lending records", "Approve, because 59 is close to 60", "Approve and set the charge to 60", "Create a lending record but leave the guide Available"],
  "Reject, and change neither the guide nor the lending records",
  "59% fails “at least 60%”. A failed request changes nothing.",
  "60% on an available guide meets the threshold. A high value such as 68% also meets it when the guide is available.",
  "Prof study notes, W11 p.8",
  "Write the start state: available, 59%. The charge condition fails.")

M("w11", "oop-model",
  "What is abstraction in the charger model?",
  ["Include id, battery, and status; leave out sticker colour if the loan rule does not use it", "Store every detail of the desk", "Hide the battery so the rule cannot see it", "Skip the availability check"],
  "Include id, battery, and status; leave out sticker colour if the loan rule does not use it",
  "Abstraction is about relevance, not merely hiding fields.",
  "If a later requirement uses sticker colour, the model can change.",
  "OOP study notes, section 5",
  "Encapsulation is what forces loanOut() to obey the rule.",
  "", "encapsulation-abstraction")

M("w11", "testing",
  "A boundary test of the museum rule should keep which conditions valid while the charge varies?",
  ["The other conditions, including availability", "None of them", "Only the sticker colour", "The historical purchase price"],
  "The other conditions, including availability",
  "Isolating the threshold means the other required conditions stay valid.",
  "Then vary availability in a separate case.",
  "Prof study notes, W11 p.8",
  "59, 60, and a clearly sufficient value are the charge comparisons.")

M("w11", "trace-rules",
  "What is the general museum invariant?",
  ["One resource cannot have two active lending records", "Every guide must stay at 100% charge", "A failed request creates a failed LendingRecord", "Past loans are deleted when a new one starts"],
  "One resource cannot have two active lending records",
  "Evaluate every required condition before committing success.",
  "Many past records are allowed. Two active records are not.",
  "Prof study notes, W11 p.8",
  "The charger invariant is the same idea: at most one active loan.")

M("w11", "history-price",
  "RequestEntry is responsible for what?",
  ["One item reference and a positive quantity", "The current catalogue price and stock", "The unit price at completion", "The completed purchase"],
  "One item reference and a positive quantity",
  "SupplyItem owns id, description, current price, and stock.",
  "Purchase is the completed request. PurchaseEntry records quantity and unit price at completion.",
  "Prof study notes, W11 p.10",
  "Adding the entry checks quantity and does not reserve stock.")

O("w11", "trace-rules",
  "Put the museum lending stages in order.",
  ["Locate the guide",
   "Check availability and at least 60% charge",
   "Apply the lending record and the In Use status together",
   "Return the outcome, either success or the rejection reason"],
  "You need a real guide before you can test it, and you apply both successful changes only after every condition holds.",
  "A failed check stops before the stored state changes.",
  "Prof study notes, W11 p.8",
  "M8 available at 68% passes. M8 already In Use fails even at 68%.")

O("w11", "testing",
  "Put the steps of running a recorded test case in order.",
  ["Record the initial state and the input",
   "Write the expected outcome",
   "Run the case and record the observed outcome",
   "Compare expected with observed"],
  "The expected result is written before the run, so the observed result can be compared with a decision you already made.",
  "A mismatch with the agreed requirement is a defect.",
  "Prof study notes, W11 p.9",
  "After a repair, repeat that same case as a regression test.")

O("w11", "testing",
  "Put the defect-handling steps in order.",
  ["The observed outcome differs from the expected outcome",
   "Record the defect as a mismatch with the agreed requirement",
   "Repair the code",
   "Repeat the same case as a regression test"],
  "You name the mismatch before the repair, and the old case is what you repeat afterward.",
  "The regression run is evidence about that case, not proof of every behaviour.",
  "Prof study notes, W11 p.9",
  "Do not change the expected result just to match the bug.")

O("w11", "history-price",
  "Put the stationery request events in order.",
  ["Add an item to the request; quantity is checked and nothing is reserved",
   "Stock changes before completion",
   "Revalidate the whole request at completion",
   "Record the purchase and reduce stock together only if every entry passes"],
  "The first check does not reserve stock, so a later change can make the old check stale.",
  "If one entry fails at completion, no purchase is recorded and no stock changes.",
  "Prof study notes, W11 p.10",
  "Three folders recorded at CAD 4 stay at CAD 4 if the catalogue later becomes CAD 5.")

O("w11", "trace-rules",
  "Put the charger algorithm’s checks in order.",
  ["Find the charger by id and reject if it is absent",
   "Reject if the student id is invalid or the status is not Available",
   "Reject if batteryPercent is below 50",
   "Create the loan and mark the charger On Loan as one successful operation"],
  "Every reject happens before stored state changes. The loan and the status change together only after all checks.",
  "The fifth step in the notes is to return confirmation. Due time is start time plus 2 hours.",
  "OOP study notes, section 3",
  "C12 available at 80% approves. C13 at 20% rejects. C14 at 50% approves. C12 already On Loan rejects.")

O("w11", "testing",
  "Put a careful boundary test of the museum charge rule in order.",
  ["Set the guide Available so availability is not the cause",
   "Try 59% and expect rejection with no state change",
   "Try 60% and expect success if every other condition holds",
   "Try a clearly higher charge, such as 68%, as another success case"],
  "One condition changes at a time, so you know which rule caused the result.",
  "Then vary availability separately, with the charge kept valid.",
  "Prof study notes, W11 p.8",
  "The charger boundary uses 49, 50, and 80 the same way.")

O("w11", "oop-model",
  "Put the path from a requirement to evidence in order.",
  ["A requirement explains the allowed behaviour",
   "A design assigns data and responsibilities",
   "An algorithm orders the steps, and source code implements them",
   "A test compares observed behaviour with the requirement"],
  "The test is evidence about the requirement. It comes after the behaviour has been specified and implemented.",
  "Pseudocode sits with the algorithm: it describes the logic without a language’s syntax.",
  "Prof study notes, W11 p.8",
  "The museum rule and the charger rule are two different thresholds: 60% and 50%.")

O("w11", "history-price",
  "Put a successful Campus Cart checkout in order.",
  ["The cart holds lines that were checked but not reserved",
   "Checkout checks every line’s stock again",
   "Every line passes",
   "Create the Order with prices at purchase time and reduce stock together"],
  "The reservation does not happen at add time, so checkout must recheck before any stock change.",
  "If any line fails, stop with no Order and no stock change.",
  "OOP study notes, sections 7 and 8",
  "An old order keeps its purchase price if the catalogue changes later.")

P("w11", "oop-model",
  "Match each museum item to what it is.",
  [["AudioGuide", "A class"],
   ["M8", "An object"],
   ["chargePercent", "An attribute"],
   ["canLend()", "A method"]],
  "The class is the description. M8 is one guide. Charge is state. canLend() is behaviour.",
  "The charger pair is the same shape: Charger, C12, batteryPercent, loanOut().",
  "Prof study notes, W11 p.9",
  "“Battery is 80%” is a value, not another object.",
  "class-object", "class-object")

P("w11", "testing",
  "Match each test to its focus.",
  [["Unit test", "One method in isolation"],
   ["Integration test", "Several cooperating parts and their combined result"],
   ["Boundary test", "Values at and near a decision limit"],
   ["Regression test", "A previously failing case repeated after the repair"]],
  "Each test answers a different question. Do not use one name for all four.",
  "isReady() alone is unit. The lending record and the guide status together are integration. 59 and 60 are boundary. The repaired case is regression.",
  "Prof study notes, W11 p.9",
  "Write the expected result before the run.",
  "tests", "unit-integration")

P("w11", "history-price",
  "Match each stationery entity to its responsibility.",
  [["SupplyItem", "Id, description, current price, and stock"],
   ["RequestEntry", "One item reference and a positive quantity"],
   ["Purchase", "The successfully completed request"],
   ["PurchaseEntry", "Quantity and the unit price at completion"]],
  "Current facts and historical facts live on different records.",
  "The catalogue price can change later. The PurchaseEntry keeps the earlier price.",
  "Prof study notes, W11 p.10",
  "Three folders at CAD 4 stay CAD 12 even when the catalogue becomes CAD 5.",
  "price", "current-historical")

P("w11", "oop-model",
  "Match each idea to the example.",
  [["Encapsulation", "loanOut() checks the rules before it changes status"],
   ["Abstraction", "Leave out sticker colour when the loan rule does not use it"],
   ["Invariant", "One charger cannot have two active loans"],
   ["Precondition", "Available and battery at least 50% before approving"]],
  "Encapsulation protects a rule. Abstraction chooses relevant detail. An invariant must stay true. A precondition is required before success.",
  "A naming convention such as an underscore is not, by itself, privacy.",
  "OOP study notes, sections 3 and 5",
  "The museum precondition is available and at least 60% charge.",
  "", "encapsulation-abstraction")

P("w11", "history-price",
  "Match each Campus Cart class to what it holds.",
  [["Product", "SKU, name, current price, and stock that is never negative"],
   ["CartLine", "A product reference and a positive quantity"],
   ["Order", "Created only by a successful checkout"],
   ["OrderLine", "The line with the unit price at purchase time"]],
  "The cart is not the order. The order keeps the historical price.",
  "Adding to the cart does not reserve stock. Payment and delivery are out of scope.",
  "OOP study notes, sections 7 and 8",
  "One failed line means no Order and no stock change.")

P("w11", "oop-model",
  "Match each term to its meaning.",
  [["Requirement", "Explains the allowed behaviour"],
   ["Design", "Assigns data and responsibilities"],
   ["Algorithm", "A finite ordered procedure"],
   ["Pseudocode", "Describes the logic without a language’s syntax"]],
  "The requirement is what must happen. The design assigns owners. The algorithm orders the steps. Pseudocode writes those steps without language syntax.",
  "Source code implements the plan. A test compares observed behaviour with the requirement.",
  "Prof study notes, W11 p.8",
  "Pseudocode does not run by itself.")

P("w11", "trace-rules",
  "Match each start state to the result.",
  [["C12 Available at 80%", "Approve, create the loan, mark On Loan"],
   ["C13 Available at 20%", "Reject; no loan and no status change"],
   ["C14 Available at 50%", "Approve, because at least 50% includes 50"],
   ["C12 already On Loan at 80%", "Reject; no second active loan"]],
  "Read the start state, then apply both conditions.",
  "Battery and availability can fail separately. A rejection changes nothing.",
  "OOP study notes, section 3",
  "Due time on success is two hours after the start.")

P("w11", "testing",
  "Match each museum case to the test idea.",
  [["canLend() alone at 59, 60, and 68", "Unit test of one method"],
   ["Lending record and In Use status agree", "Integration test"],
   ["Available guide at exactly 60%", "Boundary test"],
   ["The old failure run again after the fix", "Regression test"]],
  "Say what each test can reveal. One method is not the whole lending operation.",
  "Keep the other conditions valid while you move along the charge boundary.",
  "Prof study notes, W11 pp.8 and 9",
  "A repaired failing test becomes regression evidence when you repeat it.",
  "", "boundary-regression")

P("w11", "history-price",
  "Match each price fact to the record that owns it.",
  [["Current catalogue price of CAD 5", "SupplyItem"],
   ["CAD 4 per folder on the completed purchase", "PurchaseEntry"],
   ["Positive quantity on a pending request", "RequestEntry"],
   ["The completed request as a whole", "Purchase"]],
  "The present price and the historical price are not the same field.",
  "3 folders at CAD 4 remain CAD 12 after the catalogue changes.",
  "Prof study notes, W11 p.10",
  "Stock on SupplyItem is rechecked because the request did not reserve it.",
  "price", "current-historical")

card("w11", "Charger rule", "Approve only if Available and battery is at least 50%. Success creates a 2-hour loan and marks the charger On Loan. Rejection changes nothing.", "OOP study notes, section 1")
card("w11", "Charger traces", "C12 Available 80%: approve. C13 Available 20%: reject. C14 Available 50%: approve. C12 already On Loan: reject.", "OOP study notes, section 3")
card("w11", "Museum rule", "Available and at least 60% charge. Success creates a LendingRecord and sets In Use together. Failure changes neither.", "Prof study notes, W11 p.8")
card("w11", "Museum numbers", "Test 59, 60, and a clearly sufficient value. Keep other conditions valid, then vary availability separately.", "Prof study notes, W11 p.8")
card("w11", "M8", "Available at 68%: approve. Already In Use at 68%: reject. Past loans do not allow a second active loan.", "Prof study notes, W11 pp.8–9")
card("w11", "Class vs object", "AudioGuide is a class. M8 is an object. chargePercent is an attribute. canLend() is a method.", "Prof study notes, W11 p.9")
card("w11", "Encapsulation vs abstraction", "Encapsulation: the operation enforces the rules before it changes state. Abstraction: keep id, charge, and status; omit a sticker unless a requirement uses it.", "Prof study notes, W11 p.9")
card("w11", "Four tests", "Unit: one method. Integration: parts together. Boundary: at and near the limit. Regression: the old failure after the repair.", "Prof study notes, W11 p.9")
card("w11", "Test case", "Initial state, input, expected outcome, observed outcome. Write the expected result before the run.", "Prof study notes, W11 p.9")
card("w11", "Evidence", "Passing selected tests is evidence for those cases, not proof of every behaviour. A defect is a mismatch with the requirement.", "Prof study notes, W11 p.9")
card("w11", "CAD 4", "Three folders bought at CAD 4 stay CAD 4 each (CAD 12) after the catalogue becomes CAD 5.", "Prof study notes, W11 p.10")
card("w11", "No reserve", "Adding to a request or cart checks quantity and does not reserve stock. Recheck at completion. One failure means no purchase and no stock change.", "Prof study notes, W11 p.10")
card("w11", "Pseudocode", "A plan that is not tied to one language. It does not run by itself. Source code implements it.", "OOP study notes, section 2")
card("w11", "Underscore", "A leading underscore in Python is not, by itself, enforced privacy.", "OOP study notes, section 5")

sheet("w11", "W11 Object-oriented programming", [
  {"h": "Two lending rules — do not mix the numbers", "rows": [
    ["Charger", "Available AND battery at least 50%. Loan is 2 hours. Status becomes On Loan."],
    ["Museum guide", "Available AND charge at least 60%. Creates a LendingRecord and sets In Use."],
    ["Both failures", "Change no stored state"],
    ["Both invariants", "At most one active loan or lending record"]
  ]},
  {"h": "Charger traces", "rows": [
    ["C12, Available, 80%", "Approve"],
    ["C13, Available, 20%", "Reject"],
    ["C14, Available, 50%", "Approve, because at least includes 50"],
    ["C12, On Loan, 80%", "Reject"]
  ]},
  {"h": "Museum traces", "rows": [
    ["M8 Available, 68%", "Approve"],
    ["M8 Available, 60%", "Approve if every other condition holds"],
    ["M8 Available, 59%", "Reject"],
    ["M8 already In Use, 68%", "Reject"]
  ]},
  {"h": "Words", "rows": [
    ["Class", "AudioGuide or Charger, the description"],
    ["Object", "M8 or C12, one instance"],
    ["Attribute", "chargePercent or batteryPercent"],
    ["Method", "canLend() or loanOut()"],
    ["Encapsulation", "The operation checks the rule before it changes state"],
    ["Abstraction", "Keep what the rule needs; omit the sticker unless a requirement uses it"],
    ["Algorithm", "A finite ordered procedure"],
    ["Pseudocode", "The logic without one language’s syntax; it does not run by itself"]
  ]},
  {"h": "Tests", "rows": [
    ["Unit", "One method, such as canLend() or isReady()"],
    ["Integration", "Lending record and status change together"],
    ["Boundary", "59 / 60 / high, or 49 / 50 / 80"],
    ["Regression", "Repeat the case that failed, after the repair"],
    ["A test case", "Initial state, input, expected, observed"],
    ["Expected result", "Write it before you run the test"],
    ["What testing proves", "Evidence for the cases you ran, not every possible behaviour"]
  ]},
  {"h": "Price and stock", "rows": [
    ["SupplyItem", "Current price and stock"],
    ["PurchaseEntry", "Quantity and unit price at completion"],
    ["CAD 4", "Stays CAD 4 after the catalogue becomes CAD 5; 3 × 4 = 12"],
    ["Add to cart or request", "Check quantity; do not reserve"],
    ["Completion", "All or nothing. One failure: no purchase, no stock change"],
    ["Out of scope", "Payment and delivery in the Campus Cart case"]
  ]}
])
