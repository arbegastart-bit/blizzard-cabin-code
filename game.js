const storyEl = document.getElementById("story");
const choicesEl = document.getElementById("choices");

function show(text, choices) {
  storyEl.textContent = text;
  choicesEl.innerHTML = "";
  choices.forEach(c => {
    const btn = document.createElement("button");
    btn.textContent = c.text;
    btn.onclick = c.action;
    choicesEl.appendChild(btn);
  });
}

/* ---------------- GAME START ---------------- */
function start() {
  show(
`INTRO: 
 \tYou live in a small cabin on a mountain. A popular hiking trail runs close to your home. On several occasions you have let a stranded hiker wait out a blizzard in your home.
 \tIt has been snowing heavily all day and into the night. Midnight has nearly struck.
 \tYou are preparing a cup of tea when you hear a knock at your door. Do you…
 IGNORE the knock 
 or 
 CHECK the lock 
 or 
 OPEN the door`,
[
  { text: "IGNORE", action: ignore },
  { text: "CHECK", action: check },
  { text: "OPEN", action: openDoor }
]);
}

/* ---------------- IGNORE PATH ---------------- */
function ignore() {
  show(
`\tYou don't move towards the door. Instead you sip at your tea and push aside the guilt of leaving a hiker stranded outside. You tell yourself it's their own fault for not checking the weather.
 \tSuddenly, from across the house, you hear your doorknob turn. You can't see the door from where you sit in the kitchen, but you hear it creak open. You have left it unlocked.  Somebody steps inside with heavy boots. Do you…
 CONFRONT the invader 
 or 
 HIDE`,
[
  { text: "CONFRONT", action: confront },
  { text: "HIDE", action: hide }
]);
}

function confront() {
  show(
`\tYou jump to your feet. Maybe they thought the house was abandoned. When you round the corner you see the invader has a ragged beanie, a thick coat, and large heavy boots. Clumps of snow cling to his body. He stares as you.
\t"Can I help you?" you ask.
\tHe steps toward you. Do you…
 OFFER him a place to sleep 
 or 
 KICK him out`,
[
  { text: "OFFER", action: offer },
  { text: "KICK", action: kickOut }
]);
}

function offer() {
  show(
`\t"How about I grab a spare blanket for you?" you ask kindly. "You can sleep on my couch."
\tHe smiles without showing his teeth and walks past you into your small living room. You watch him settle on your couch and look expectantly at you before hurrying down the hall grab a heavy blanket from your bedroom closet. You rifle through the linens. When you have found a nice thick quilt you turn around to see the man standing in your bedroom doorway.
\t"I didn't hear you there," you tell him as he accepts the bedding with the same smile. He nods and walks back to the living room. You follow. You're beginning to feel nervous about the man. Do you…
 go to BED and lock your bedroom door 
 or 
 try to CHAT with the man 
 or 
 KICK him out`,
[
  { text: "BED", action: bedEnding },
  { text: "CHAT", action: chatEnding },
  { text: "KICK", action: kickOut }
]);
}

function bedEnding() {
  show(
`\tPushing aside your doubts, you return to your bedroom, glad for the bolt on its door as you lock it. You climb beneath your covers and are drifting off to sleep when you hear a faint knock on the door. A second later the doorknob shakes. The knocking comes again, hard enough to rattle the door in its frame. The noise sets your heartbeat racing and you scramble out of bed. Opening the door is not an option. You only hope it holds. You have a hunting rifle laid across your workdesk, partially disassembled where you have been working to replace a broken part. It is not loaded. You pick it up anyways and rap it against the desk.
\t"I have a gun!" you yell, and the knocking stops. After another few seconds you hear the man stomp away. His boots thud as he exits the house and slams the door. You run out and bolt it shut. Your heart doesn't stop racing for a long while.
NARROW ESCAPE 2 ENDING`,
[
  { text: "Restart", action: start }
]);
}

function chatEnding() {
  show(
`\tYou lean against the wall as the man spreads the blanket across the couch and settles down on it.
\t"What brings you hiking out here?" you ask casually. "It's a long way from town."
\tHe nods and speaks. "Yeah, it is."
\t"Don't see a lot of people out here…" you continue, hoping for some conversation.
\t"No, you don't." He rises to his feet and pulls a long knife from his back pocket. He's still smiling.
\t"What are you doing?" you ask, backing away as he steps forward.
\tHe springs forward. The last thing you see is the blade descending towards you.
FOOLISH ENDING`,
[
  { text: "Restart", action: start }
]);
}

function kickOut() {
  show(
`\t"Get out of my house," you tell the man. He stands silently, then turns around and clomps out. He doesn't shut the door behind him, so you step forward to close it. When you peer outside into the storm he has already disappeared. You suddenly feel guilty for turning away a stranded hiker. Do you…
 FORGET 
 about him and go to bed 
 or 
 FOLLOW his footsteps to try to find him`,
[
  { text: "FORGET", action: forgetEnding },
  { text: "FOLLOW", action: followEnding }
]);
}

function forgetEnding() {
  show(
`\tYou sigh and lock the door. Maybe if he comes back you'll let him in. But he doesn't, and you go to bed in peace.
NARROW ESCAPE 1 ENDING`,
[
  { text: "Restart", action: start }
]);
}

function followEnding() {
  show(
`\tYou equip yourself with a coat, boots, and a flashlight before stepping outside. When you close the door behind you it becomes very dark. Blinking to clear the snowdust that has already landed on your eyelashes, you begin tracking the footsteps. The snow is thick in the air, and you can only barely see your own feet. You enter the heavy forest that surrounds your home. Tree trunks loom out of the dark to either side. Your face and hands are burning with cold, and you have nearly made up your mind to turn around when you see suddenly that you've been brought in a circle. The tracks you've been following merge with slightly older footprints. Maybe the man decided to come back after all, but now he'll only find an empty house. You begin trudging back home. After a few steps you hear a noise behind you. You look back. The man is loping towards you out of the darkness, something sharp glinting in his hand. You run away, but he is faster.
AND THEY NEVER FOUND YOUR BODY ENDING`,
[
  { text: "Restart", action: start }
]);
}

/* ---------------- HIDE PATH ---------------- */

function hide() {
  show(
`\tYou look around. There's no obvious place to hide, but you consider the counter under the sink, or beneath your couch. Do you go to the…
 SINK 
 or under the 
 COUCH`,
[
  { text: "SINK", action: sinkEnding },
  { text: "COUCH", action: couchEnding }
]);
}

function sinkEnding() {
  show(
`\tYou walk over to the sink, open the cupboard beneath it, and crouch down to look inside. It seems like there's enough room for you to fit. You crawl into the small, dark space, pull the cupboard door gently closed, and wait. For a while there's only the sound of your own panicked breathing. The footsteps wander through the house, pausing in the living room, then down the hall to your bedroom, and finally back out to the kitchen. But the person does not check under the sink. Eventually, they leave your house. You check for stolen items, but nothing seems to be missing. You lock the front door and finish your tea in peace.
HIDEY-HOLE ENDING`,
[
  { text: "Restart", action: start }
]);
}

function couchEnding() {
  show(
`\tYou walk to your couch and lower yourself to the floor to slide underneath. You see the invader for a moment as you move. He begins to turn towards you. Before you make eye contact you slip beneath the couch. His footsteps approach your hiding spot. Large boots stop inches from your nose, and a second later a face dips into view. The man yanks you into the open and perforates you with a knife.
HIDE AND SEEK ENDING`,
[
  { text: "Restart", action: start }
]);
}

/* ---------------- CHECK PATH ---------------- */

function check() {
  show(
`\tYou walk across your cabin to check if the door is locked. It is not, so you slide the bolt and retreat to your bedroom to tuck yourself in. As you lay in silence you realize you're waiting for another knock, but none comes. Despite yourself, you begin to worry about the fate of the stranger. What if you wake up the next morning to find someone frozen into a popsicle on your doorstep?
\tYou've been lying awake for almost half an hour now, and you begin to feel quite cold. You finally give up on sleep and think for a minute. You can start a fire going in your hearth, or you could look the around the house to check if a window is letting in drafts.
 FIRE 
 or 
 WINDOWS`,
[
  { text: "FIRE", action: fire },
  { text: "WINDOWS", action: windowsEnding }
]);
}

function fire() {
  show(
`\tYou put on your boots and a coat and walk to your back door. A large drift of snow is piled against your house, nearly barricading you inside. You get the door open with some effort and wade over to where the firewood should be buried under the snow. As you kick around for it, you notice something out of the corner of your eye. Someone is standing at the edge of your backyard. You are not sure if they're aware you've seen them. Do you… 
 CALL out 
 or 
 ABANDON the firewood and go back inside`,
[
  { text: "CALL", action: callEnding },
  { text: "ABANDON", action: abandonEnding }
]);
}

function callEnding() {
  show(
`\t"Do you need something?" you yell. 
They beckon you forward. They don't look injured, so you don't move.
\t"I'm going inside. Get off my property or I'll come back out with a rifle," you tell them.
\tThe person begins striding forward, and you go to the door and pull at it, but the snow has filled back in, blocking it shut. The last thing you feel is a blade in your back.
SO CLOSE YET SO FAR ENDING`,
[
  { text: "Restart", action: start }
]);
}

function abandonEnding() {
  show(
`\tYou step back towards your door. The figure begins walking across your lawn towards you. You reach the door and find that it's been partially blocked by snow again. It takes a few seconds to open it enough to slide inside. You hear the person's footsteps on your porch as you close the door and slide the bolt. A second later, the doorknob rattles. You reevaluate your priorities and go to bed without a fire.
NARROW ESCAPE 3 ENDING`,
[
  { text: "Restart", action: start }
]);
}

function windowsEnding() {
  show(
`\tYou check your bedroom window, then your bathroom, and then your kitchen, where something outside catches your attention. The window itself is shut, but there seems to be someone standing at the edge of your backyard. You stare for a minute before tugging the window blinds down to cover the glass. You grab an extra blanket and go back to bed.
THANKS BUT NO THANKS ENDING`,
[
  { text: "Restart", action: start }
]);
}

/* ---------------- OPEN PATH ---------------- */

function openDoor() {
  show(
`\tA middle-aged man is standing on your stoop. He is wearing a ragged beanie, a thick coat, and large heavy boots. He doesn't have a backpack, which is unusual for hikers in this area. As soon as you open the door he moves to step inside. Do you…`,
[
  { text: "ALLOW", action: offer },
  { text: "SHUT", action: shutEnding }
]);
}

function shutEnding() {
  show(
`\tYou manage to slam the door before he makes it inside. The doorknob starts to turn, but you slide the bolt. The knob rattles for a few seconds before going still. You wait for a minute, but there are no further sounds, so you retreat to your bedroom and tuck yourself in, putting the encounter out of your mind. You've almost drifted off to sleep when you hear a tapping from your window. You get up to pull aside the curtain and look outside. You see only darkness. You get back into bed. The tapping starts again, but you shut your eyes and ignore it. It's a while before the noise stops, and even longer before you finally fall asleep.
 MAN AT THE WINDOW ENDING`,
[
  { text: "Restart", action: start }
]);
}

/* ---------------- INIT ---------------- */
start();
