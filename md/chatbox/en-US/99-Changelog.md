<h1 id="update-log" data-toc-id="update-log">Update log</h1>
<h2 id="116" data-toc-id="116">1.1.6</h2>
<ul>
  <li><p>The web editor can connect to the game over WebSocket.</p></li>
  <li><p>Dialogue names and text, option labels, and text attachments accept vanilla text component objects with optional typewriter effects and typing speed.</p></li>
  <li><p>Added the <code>hideGui</code> dialogue setting.</p></li>
  <li><p><code>command</code>, <code>condition</code>, <code>value</code>, and <code>unlockCommand</code> support arrays of strings and remain compatible with older string values.</p></li>
  <li><p>Key prompts appear during debugging and support settings such as <code>scale</code>.</p></li>
  <li><p>Video playback supports ApricityMedia and the stable WATERMeDIA release. ChatBox uses ApricityMedia when both are installed.</p></li>
  <li><p>Dialogue in render-layer mode stays open when the player dies.</p></li>
</ul>
<h2 id="115" data-toc-id="115">1.1.5</h2>
<ul>
  <li>
    <p>The<code>chatbox</code>command adds a new<code>group</code>subcommand for creating dialogue groups, whose members automatically sync the dialogue progress of the group leader</p>
  </li>
  <li>
    <p>The<code>chatbox</code>command adds a new<code>playVideo</code>subcommand for playing videos</p>
  </li>
  <li>
    <p><code>chatbox command nextDialogue</code> adds an optional numeric parameter for force-jumping dialogues, which can be a negative number</p>
  </li>
  <li>
    <p>Videos:</p>
    <ul>
      <li>
        <p>Compatible with<a href="https://modrinth.com/mod/watermedia" target="_blank"
            rel="noopener noreferrer nofollow"><u>WATERMeDIA</u></a>
          version 3.0.0.23, while keeping compatibility with the old version (2.1.25) (the mod for 26.1 only supports 3.0.0.23)</p>
      </li>
      <li>
        <p>New field<code>removeOnEnd</code>(defaults to<code>true</code>)</p>
      </li>
      <li>
        <p>
          New field<code>removeOnNext</code>(defaults to<code>true</code>) (see the <strong>Video</strong> section of the main documentation for details)
        </p>
      </li>
    </ul>
  </li>
  <li>
    <p>If the dialogue theme has no fast-forward key configured, fast-forwarding dialogues is also not allowed in rendering-layer mode</p>
  </li>
  <li>
    <p>New config option<code>disableMouseScroll</code>(defaults to<code>false</code>)</p>
  </li>
</ul>
<h2 id="114" data-toc-id="114">1.1.4</h2>
<ul>
  <li>
    <p>Optimized rendering of the history record interface</p>
  </li>
  <li>
    <p>
      Optimized MVEL parsing, see the Extended features - MVEL documentation for details. Now it can be written in the dialogue text<code>&lt;&lt;MVEL code&gt;&gt;</code>Used as a more powerful placeholder (requires code execution with a return value)
    </p>
  </li>
  <li>
    <p>Newly added fields for dialogue text configuration:</p>
    <ul>
      <li>
        <p><code>bgm</code>: Used to control background music playback</p>
        <ul>
          <li>
            <p>If the value is valid, as long as the player is in the dialog interface, the sound effect will play repeatedly</p>
          </li>
          <li>
            <p>In consecutive dialogues, if the field value is the same, the background music will not restart</p>
          </li>
          <li>
            <p>Filling in an empty string will stop the background music (I don't want to add a field like stop BGM just for the BGM).</p>
          </li>
          <li>
            <p>If you don't write this field (i.e., in the case of null), there will be no action (meaning you can only write this field when you need to play or stop background music)</p>
          </li>
        </ul>
      </li>
      <li>
        <p><code>stayTick</code> sets the wait in ticks before a click can advance the dialogue. It defaults to <code>0</code>. Any negative integer blocks ordinary click-to-advance while options and portrait click events can still jump.</p>
      </li>
    </ul>
  </li>
  <li>
    <p>Fixed a bug where it could not properly check if the sound effect was playing</p>
  </li>
</ul>
<h2 id="113" data-toc-id="113">1.1.3</h2>
<ul>
  <li>
    <p>The component adds widthReference and heightReference fields to ensure that the image's aspect ratio remains unchanged under different window sizes</p>
  </li>
  <li>
    <p>Fixed a dialog jump trigger when jumping to a new line of dialogue (<code>jump</code>) events can cause crash bugs</p>
  </li>
</ul>
<h2 id="112" data-toc-id="112">1.1.2</h2>
<ul>
  <li>
    <p>Introducing MVEL makes character illustration configuration conditional judgment simpler and more flexible. To address this, the component rendering event has been changed as follows:</p>
    <ul>
      <li>
        <p>
          It has increased<code>condition</code>field, leaving it blank means unconditional. By default, the client executes mvel. If <code>execute</code>It starts with the server executing commands, if used as <code>server:</code>It starts by executing mvel on the server
        </p>
      </li>
      <li>
        <p>
          Two new trigger timings have been added:<code>tick</code>And<code>check</code>(Even if not rendered, it will run once and can be used for hidden components)
        </p>
      </li>
      <li>
        <p>Some new types have been added:<code>lock, unlock, set_normal, mvel</code></p>
      </li>
    </ul>
  </li>
  <li>
    <p>
      Character art has now been added<code>isLock</code>And<code>lockTexture</code>Field; Optional<code>unlockCommand</code>Field logic and component events<code>condition</code>The field is the same, and the effect is the same as before
    </p>
  </li>
  <li>
    <p><code>chatbox</code>Commands added<code>mvelTest</code>Sub-commands to facilitate testing mvel execution</p>
  </li>
</ul>
<h2 id="111" data-toc-id="111">1.1.1</h2>
<ul>
  <li>
    <p>New configuration item: Image portrait width scaling ratio</p>
  </li>
  <li>
    <p>New creature entity rendering type illustrations have been added</p>
  </li>
</ul>
<h2 id="11" data-toc-id="11">1.1</h2>
<ul>
  <li>
    <p>Update the built-in sample dialogue packets</p>
  </li>
  <li>
    <p>Remove the dialog name that comes with []</p>
  </li>
  <li>
    <p>Optimized the execution method of commands and options to unlock commands</p>
  </li>
  <li>
    <p>
      Component additions<code>hidden</code>(Used with the latter) and <code>renderEvents</code>Fields (i.e., component rendering events can be defined directly within the theme)
    </p>
  </li>
  <li>
    <p>Character Art Related:</p>
    <ul>
      <li>
        <p>Now, dialogs, options, and buttons are all subclasses of portraits, meaning you can add animations and rendering attachments</p>
      </li>
      <li>
        <p>Portraits can be set to a mouse floating texture</p>
      </li>
      <li>
        <p>Rendering attachments can be changed through animation</p>
      </li>
      <li>
        <p>Render attachments now have new text types</p>
      </li>
      <li>
        <p>Added to replace portraits in dialog files<code>replace</code>field, used to remove other illustrations with the same ID</p>
      </li>
    </ul>
  </li>
  <li>
    <p>Debugging function optimized, allowing more parameters to be adjusted, supporting packet reloading via shortcuts</p>
  </li>
  <li>
    <p>
      Two new built-in component rendering event types have been added (<code>PLAY_ANIMATION</code>And<code>RESTART_ANIMATION</code>）
    </p>
  </li>
  <li>
    <p>Optional<code>next</code>If the field is filled in<code>this</code>, will not jump (the corresponding component rendering event will also be used).</p>
  </li>
  <li>
    <p>
      <span data-type="hidden-text">Compatible with the Placeholder API plugin (test environment is a hybrid Arclight fabric; please contact the author if needed, but probably very few people use it).</span>
    </p>
  </li>
</ul>
<h2 id="109" data-toc-id="109">1.0.9</h2>
<ul>
  <li>
    <p>Dialogues can add multiple target entities, making it easier to interact with entities and call data during the conversation;</p>
  </li>
  <li>
    <p>Add placeholders related to the entity data of the dialogue target, which can be parsed into corresponding data in the dialogue text and commands. See placeholders for details</p>
  </li>
  <li>
    <p>Dialogue with JSON:</p>
    <ul>
      <li>
        <p>Some components have been added<code>renderEvents</code>fields, see Dialogue Component Rendering Event for details</p>
      </li>
      <li>
        <p>Newly added<code>animationFPS</code>Field, used to limit the frame rate of character animations, default value is 60</p>
      </li>
      <li>
        <p>
          Newly added<code>autoPlayTick</code>A field used to adjust the delay of automatically jumping to the next dialogue. The default value is 20 (for dialogues with sound effects, the delay will not exceed 20).
        </p>
      </li>
      <li>
        <p>
          Options for hiding and locking are now the main reasons<code>unlockCommand</code>And<code>isLock</code>Parameter control, according to<code>execute if</code>Or<code>execute unless</code>The execution result of the instruction determines whether it is hidden or locked
        </p>
      </li>
      <li>
        <p>Some fields have been removed; now, all text in JSON dialogues uses translation keys</p>
      </li>
    </ul>
  </li>
  <li>
    <p>New dialog configuration items added in the theme<code>textAlign</code>Fields, meaning they support centered alignment and right alignment</p>
  </li>
  <li>
    <p>
      <code>SkipChatEvent</code>Changed to dual-end events, making it easier to modify conversations on the server side<span data-type="hidden-text">(Because it's dual-ended, the chatBoxScreen parameters are gone again, oh sad)</span>。 Closing the dialogue interface will also trigger this<code>SkipChatEvent</code>At this moment,<code>index</code>The parameter is -1
    </p>
  </li>
  <li>
    <p>Rendering adjustments:</p>
    <ul>
      <li>
        <p>The position of the options will now be based on the options<code>alignY</code>Parameters are automatically adjusted, optimizing the alignment of option text</p>
      </li>
      <li>
        <p>Portraits now scale based on the center of the image, rather than the top left corner</p>
      </li>
    </ul>
  </li>
  <li>
    <p>Add simple dialog debugging features by pressing F3 in the screen dialog box to enter</p>
  </li>
  <li>
    <p>Add text Zhuyin tags; see placeholders for details</p>
  </li>
  <li>
    <p><code>ChatBoxUtil</code>Added more methods to make it easier to dynamically modify dialogues using kubejs</p>
  </li>
</ul>
<h3 id="destructive-modification-prompts" data-toc-id="destructive-modification-prompts">Destructive modification prompts</h3>
<ul>
  <li>
    <p>Due to optimized text alignment in options, the text in the new version may be misaligned. Please modify the options in the theme file<code>optionChatX</code>Parameters</p>
  </li>
  <li>
    <p>Since the portrait scaling method is now based on the image center, the scaled portrait may be misaligned. Please adjust the portrait's coordinate parameters (debug mode recommended).</p>
  </li>
  <li>
    <p><code>SkipChatEvent</code>Changed to dual-end events, and the parameters of these events have also been changed</p>
  </li>
  <li>
    <p>
      The Option Click Event (ChatOptionClickEvent) has been completely redesigned as a Dialogue Component Rendering Event (ComponentEvent), so the corresponding method in the kubejs utility class is<code>registerClickEvent</code>Change to<code>registerComponentEvent</code>, and the parameters have changed
    </p>
  </li>
  <li>
    <p>Since option hiding and locking are now controlled by commands, all parameters related to the old scoreboard have been completely removed (although probably no one uses it, but I still want to mention it).</p>
  </li>
</ul>
<h2 id="108" data-toc-id="108">1.0.8</h2>
<ul>
  <li>
    <p>
      <code>chatbox</code>Commands added<code>command</code>Sub-commands, which can enter the next sentence, toggle automatic dialogue functions, and change whether the dialog box is screen or render (with the corresponding configuration items removed).
    </p>
  </li>
  <li>
    <p>In render mode, the key prompts<code>visible</code>If so<code>false</code>Button monitoring will be canceled at the same time</p>
  </li>
  <li>
    <p>Added compatibility for Terra creatures, allowing the replacement of the Terra creature dialog box</p>
  </li>
  <li>
    <p>In Screen mode, add a right-click to hide dialog box</p>
  </li>
  <li>
    <p>Added a configuration item to adjust the text display speed in the dialog box</p>
  </li>
  <li>
    <p>
      Add a portrait control system, which can carry over the portrait from the previous dialogue and optionally delete part of the illustration (add<code>clearOldPortrait</code>And<code>removePortrait</code>Parameters)
    </p>
  </li>
  <li>
    <p>Multiple images can be combined into a single portrait (added in the portrait section).<code>attachment</code>Parameters)</p>
  </li>
  <li>
    <p>Add rotation angle parameters to character illustrations and their animations</p>
  </li>
  <li>
    <p>Character art animation adds coordinate offset parameters (<code>xOffset</code>And<code>yOffset</code>) to support the relative movement of the character painting</p>
  </li>
  <li>
    <p>Topic files added<code>customAnimation</code>Fields are used for pre-drawing animations, making them easier to use for character drawings</p>
  </li>
</ul>
<h2 id="107" data-toc-id="107">1.0.7</h2>
<ul>
  <li>
    <p>New configuration item: Next sentence: If there is no new sound effect, will you interrupt the preceding sound effect?</p>
  </li>
  <li>
    <p>Fixed a bug where the dialog box crashed the first time it opened</p>
  </li>
  <li>
    <p>Repair<code>isHistoricalSkip</code>The default value is <code>true</code></p>
  </li>
  <li>
    <p>Fixed a bug where the priority of the maximum number of data pack accesses was too high, causing instructions to be unable to debug</p>
  </li>
  <li>
    <p>Fixed a bug where a large packet file caused a packet anomaly</p>
  </li>
  <li>
    <p>Remove restrictions on location and maximum size</p>
  </li>
  <li>
    <p>Make most of the numbers in the subject support decimals</p>
  </li>
  <li>
    <p>Enter the dialog box and click the option to execute the command Supports multiple commands</p>
  </li>
  <li>
    <p>Add it in the dialogue JSON<code>theme</code>Fields that can automatically bind topics when entering a conversation</p>
  </li>
  <li>
    <p>Animation supports modifying image materials</p>
  </li>
  <li>
    <p>Dialogue portraits support temporary parameter modifications</p>
  </li>
  <li>
    <p>Supports video</p>
  </li>
  <li>
    <p>Update the render mode dialog</p>
  </li>
  <li>
    <p>Fixed a bug where multiple avatars of players with different IDs could not appear in a single conversation</p>
  </li>
</ul>
<h2 id="106" data-toc-id="106">1.0.6</h2>
<ul>
  <li>
    <p>Fixed a bug where the game would crash when the dialog box text was 1 character</p>
  </li>
  <li>
    <p>Fixed a bug where background images would not be automatically cleared when switching to other dialogues</p>
  </li>
  <li>
    <p>Update the case packet</p>
  </li>
</ul>
<h2 id="105" data-toc-id="105">1.0.5</h2>
<ul>
  <li>
    <p>Records kept after redirecting to history are more reasonable</p>
  </li>
  <li>
    <p>Add parameters to restrict whether a passage can be reverted through the history interface</p>
  </li>
  <li>
    <p>Add one in a conversation<code>backgroundImage</code>Parameters can be set as background images</p>
  </li>
  <li>
    <p>Supports KubeJS-style events</p>
  </li>
  <li>
    <p>The fix dialog box will only retrieve the one from the last dialogue<code>isTranslatable</code>and other parameter bugs</p>
  </li>
  <li>
    <p>Newly added<code>maxTriggerCount</code>Set the maximum number of accesses for a conversation with a parameter</p>
  </li>
  <li>
    <p>A new progress trigger has been added, allowing you to open the dialog box using progress as a condition</p>
  </li>
  <li>
    <p>Add command<code>/chatbox maxTriggerCount</code>Modify and reset the maximum number of accesses</p>
  </li>
</ul>
<h2 id="104" data-toc-id="104">1.0.4</h2>
<ul>
  <li>
    <p>Fixed the bug where the FTB command could not open the dialog box</p>
  </li>
  <li>
    <p>Players without permission cannot execute commands that should be triggered when clicking on an option</p>
  </li>
  <li>
    <p>In the dialog box, scroll down the wheel to jump to the story, then swipe up to open the history screen. Right-click the history page to close</p>
  </li>
</ul>
<h2 id="103" data-toc-id="103">1.0.3</h2>
<ul>
  <li>
    <p>Each sentence can be selected to execute a command</p>
  </li>
  <li>
    <p>Customize animation parameters<code>x、y、scale、opacity</code>are no longer mandatory fields</p>
  </li>
  <li>
    <p>Global variables are provided for KubeJS<code>ChatBoxUtil</code>, including two sets of APIs: server-side calls and client-side calls</p>
  </li>
  <li>
    <p>To separate translation key parameters, you only need to configure them once in the dialog file (I doubt anyone would use translation keys alternately with hard code).</p>
  </li>
  <li>
    <p>Is the current dialogue allowed to be closed by ESC (default yes), and is it allowed to be time-paused when opening a dialog box in single-player mode (by default, single-player is paused, multiplayer is normal)</p>
  </li>
  <li>
    <p>
      Enter the player<code>/reload</code>It will automatically update the player's current theme style based on the previous switch, no longer needing to change theme style parameters each time to switch the theme command to refresh the current style
    </p>
  </li>
  <li>
    <p>Fixed a bug where the server failed to run and the server could not display options</p>
  </li>
  <li>
    <p><code>chatbox skip</code>group name parameters also support completion</p>
  </li>
</ul>
<h2 id="102" data-toc-id="102">1.0.2</h2>
<ul>
  <li>
    <p>Repair<code>/chatbox skip</code>A bug where commands skipping to default values have no effect</p>
  </li>
  <li>
    <p>Grant<code>SkipChatEvent</code>Add one event to the event<code>chatBoxScreen</code>Parameters</p>
  </li>
  <li>
    <p>Each item in the character illustration configuration for the dialog box theme must be added<code>type</code>Attributes</p>
  </li>
  <li>
    <p>In the dialog text configuration, the configuration for portraits has been changed to string arrays, which are no longer needed<code>type</code>And<code>value</code></p>
  </li>
  <li>
    <p>All types of character illustrations support transparency and custom animations, and images additionally support three preset animations</p>
  </li>
  <li>
    <p>Entering a conversation will turn off the music that was playing earlier</p>
  </li>
</ul>
<p></p>
