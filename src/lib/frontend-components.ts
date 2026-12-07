import type { Topic } from './sketch';

const exercise = (slug: string): [string, string][] => [
	[
		'Practise this one at GreatFrontEnd',
		`https://www.greatfrontend.com/questions/system-design/${slug}`
	]
];

const apg = (name: string, slug: string): [string, string] => [
	`WAI-ARIA: ${name} pattern`,
	`https://www.w3.org/WAI/ARIA/apg/patterns/${slug}/`
];

export const frontendComponents: Topic[] = [
	{
		id: 'design-autocomplete',
		part: 'Designing reusable components',
		title: 'Autocomplete',
		summary:
			'Suggestions appear while the user types. The component must send few requests, never show answers to an old query, and work with a keyboard.',
		points: [
			['Debounce', 'wait for a short pause in typing before asking.'],
			['Cache', 'reuse results for a query already seen, and let them expire.'],
			['Latest wins', 'cancel or ignore replies for text that is no longer in the box.'],
			['Combobox', 'arrow keys move, Enter selects, Escape closes.']
		],
		tip: 'Network replies can arrive out of order. Check which query each one answers.',
		links: [...exercise('autocomplete'), apg('combobox', 'combobox')],
		sketch: {
			kind: 'Lookup with cache',
			alt: 'The input sends a query to a controller, which checks a cache before asking the server.',
			h: 190,
			nodes: [
				{ id: 'input', label: 'Input', x: 70, y: 50, w: 100, fill: 'sky' },
				{ id: 'ctl', label: 'Controller', x: 240, y: 50, w: 110, fill: 'yellow' },
				{ id: 'srv', label: 'Server', x: 410, y: 50, w: 100, fill: 'pink' },
				{ id: 'cache', label: 'Cache', x: 240, y: 150, w: 100, fill: 'mint' }
			],
			edges: [
				{ from: 'input', to: 'ctl' },
				{ from: 'ctl', to: 'srv' },
				{ from: 'ctl', to: 'cache' }
			],
			steps: [
				{
					title: 'Wait for a pause',
					say: 'The user types, and the controller waits briefly.',
					detail:
						'A delay of a few hundred milliseconds means typing a whole word sends one request instead of one per letter. The timer restarts on every keystroke until the typing pauses.',
					send: [['input', 'ctl']]
				},
				{
					title: 'Check the cache',
					say: 'If this query was answered recently, show that.',
					detail:
						'Deleting a letter often returns to an earlier query. Serving it from memory is instant and saves the server work. Old entries are dropped by age or when the cache is full.',
					send: [['ctl', 'cache']],
					light: ['cache']
				},
				{
					title: 'Otherwise ask',
					say: 'On a miss, fetch, and cancel any older request.',
					detail:
						'An AbortController stops the request for the previous text. The new reply is stored in the cache and shown only if it still matches what is in the input box.',
					send: [['ctl', 'srv']],
					light: ['srv']
				}
			]
		}
	},
	{
		id: 'design-rich-text-editor',
		title: 'Rich text editor',
		summary:
			'Text with headings, bold and links. Strong editors keep their own model of the document and treat the page as a drawing of that model.',
		points: [
			['Own the state', 'the document is data, not whatever the HTML happens to be.'],
			['Commands', 'toolbar and keyboard make the same change in the same way.'],
			['Patch only changes', 'update the parts of the page that differ.'],
			['Composition input', 'do not interrupt typing in languages built from several keys.']
		],
		tip: 'Browsers edit HTML differently from each other. A model of your own makes them agree.',
		links: exercise('rich-text-editor'),
		sketch: {
			kind: 'Editing loop',
			alt: 'An input becomes a command, the command produces a new editor state, and only changed parts of the page are updated.',
			h: 190,
			nodes: [
				{ id: 'dom', label: 'Editable page', x: 80, y: 50, w: 130, fill: 'sky' },
				{ id: 'cmd', label: 'Command', x: 400, y: 50, w: 110, fill: 'yellow' },
				{ id: 'state', label: 'Editor state', x: 400, y: 150, w: 130, fill: 'mint' },
				{ id: 'diff', label: 'Compare', x: 80, y: 150, w: 110, fill: 'pink' }
			],
			edges: [
				{ from: 'dom', to: 'cmd' },
				{ from: 'cmd', to: 'state' },
				{ from: 'state', to: 'diff' },
				{ from: 'diff', to: 'dom' }
			],
			steps: [
				{
					title: 'Catch the intent',
					say: 'Pressing bold becomes a command.',
					detail:
						'The editor listens for events such as beforeinput and keyboard shortcuts, and turns them into named commands. It decides what happens instead of leaving that to the browser.',
					send: [['dom', 'cmd']]
				},
				{
					title: 'Make a new state',
					say: 'The command produces a new version of the document.',
					detail:
						'The old state is left unchanged, which makes undo straightforward and lets plugins check or tidy the result before it is shown, for example by merging neighbouring bold runs.',
					send: [['cmd', 'state']],
					light: ['state']
				},
				{
					title: 'Update what differs',
					say: 'Old and new are compared and the page is patched.',
					detail:
						'Only the changed nodes are touched, then the cursor is put back where the new state says it belongs. Rewriting the whole editor would be slow and lose the selection.',
					send: [
						['state', 'diff'],
						['diff', 'dom']
					]
				}
			]
		}
	},
	{
		id: 'design-dropdown-menu',
		title: 'Dropdown menu',
		summary:
			'A button opens a list of actions. Looking simple, it still needs keyboard support, focus handling and sensible positioning.',
		points: [
			['Compound parts', 'Menu, Button, List and Item share state without prop passing.'],
			['Focus', 'moves into the list on open and back to the button on close.'],
			['Positioning', 'flip or shift when near the edge of the screen.'],
			['Dismissal', 'Escape or a click outside closes it.']
		],
		tip: 'If you cannot use it with only a keyboard, it is not finished.',
		links: [...exercise('dropdown-menu'), apg('menu button', 'menu-button')],
		sketch: {
			kind: 'Focus movement',
			alt: 'The menu button opens a list, focus moves through the items, and returns to the button when the menu closes.',
			h: 190,
			nodes: [
				{ id: 'btn', label: 'Menu button', x: 100, y: 40, w: 130, fill: 'yellow' },
				{ id: 'one', label: 'Edit', x: 340, y: 40, w: 130, fill: 'sky' },
				{ id: 'two', label: 'Duplicate', x: 340, y: 100, w: 130, fill: 'sky' },
				{ id: 'three', label: 'Delete', x: 340, y: 160, w: 130, fill: 'pink' }
			],
			edges: [{ from: 'btn', to: 'one' }],
			steps: [
				{
					title: 'Open the menu',
					say: 'Press Enter on the button and focus lands on the first item.',
					detail:
						'The button reports aria-expanded so a screen reader announces that a menu opened. The list is often rendered in a portal so a scrolling parent cannot clip it.',
					send: [['btn', 'one']],
					light: ['one']
				},
				{
					title: 'Move with arrows',
					say: 'Down arrow moves to the next item.',
					detail:
						'Only one item is in the tab order at a time. Arrows move between items and wrap at the ends, Home and End jump, and typing a letter finds a matching item.',
					light: ['two']
				},
				{
					title: 'Close and return',
					say: 'Escape closes the list and focus goes back to the button.',
					detail:
						'Without this, keyboard users are dropped at the top of the page. Choosing an item does the same after running its action, and a click outside also closes the menu.',
					hide: ['one', 'two', 'three'],
					light: ['btn']
				}
			]
		}
	},
	{
		id: 'design-image-carousel',
		title: 'Image carousel',
		summary:
			'One image at a time, with buttons, swipes and sometimes autoplay. One value, the current index, drives everything.',
		points: [
			['Scroll snap', 'CSS gives smooth swiping that stops on an image.'],
			['One index', 'buttons, dots and timer all change the same number.'],
			['Preload neighbours', 'the next image is ready before it is asked for.'],
			['Pause autoplay', 'stop on hover, focus or interaction.']
		],
		tip: 'Use what the browser already does for scrolling before writing your own animation.',
		links: [...exercise('image-carousel'), apg('carousel', 'carousel')],
		sketch: {
			kind: 'State drives view',
			alt: 'Buttons and a timer change the current index, and the viewport scrolls to that image.',
			h: 190,
			nodes: [
				{ id: 'btn', label: 'Buttons', x: 75, y: 45, w: 110, fill: 'sky' },
				{ id: 'timer', label: 'Timer', x: 75, y: 145, w: 110, fill: 'pink' },
				{ id: 'idx', label: 'index = 0', x: 240, y: 95, w: 110, fill: 'yellow' },
				{ id: 'view', label: 'Image 1', x: 410, y: 95, w: 110, h: 90, fill: 'mint' }
			],
			edges: [
				{ from: 'btn', to: 'idx' },
				{ from: 'timer', to: 'idx' },
				{ from: 'idx', to: 'view' }
			],
			steps: [
				{
					title: 'Press next',
					say: 'The button adds one to the index and the view scrolls.',
					detail:
						'The button does not move images itself. It changes the number, and the viewport scrolls to match, so the dots and any label stay in step with what is visible.',
					send: [
						['btn', 'idx'],
						['idx', 'view']
					],
					set: { idx: 'index = 1', view: 'Image 2' }
				},
				{
					title: 'Wrap around',
					say: 'Past the last image comes the first again.',
					detail:
						'Taking the new index modulo the number of images handles both ends, including going back from the first. Swiping updates the same index once the scrolling has settled.',
					send: [['btn', 'idx']],
					set: { idx: 'index = 0', view: 'Image 1' }
				},
				{
					title: 'Autoplay politely',
					say: 'A timer can advance it, until the user takes over.',
					detail:
						'Moving content distracts and can be unreadable for some people. Provide a pause control, stop on focus or hover, and respect the reduced motion preference.',
					send: [['timer', 'idx']],
					light: ['timer']
				}
			]
		}
	},
	{
		id: 'design-modal-dialog',
		title: 'Modal dialog',
		summary:
			'A window above the page that must be dealt with first. The page behind is inactive, and closing returns you exactly where you were.',
		points: [
			['Native dialog', 'showModal() gives the top layer, Escape and an inert page for free.'],
			['Focus', 'goes into the dialog and returns to the trigger afterwards.'],
			['Name', 'a title linked to the dialog tells screen readers what opened.'],
			['Stacking', 'Escape closes only the dialog on top.']
		],
		tip: 'Start with the HTML dialog element and build your own only when it cannot do the job.',
		links: [...exercise('modal-dialog'), apg('modal dialog', 'dialog-modal')],
		sketch: {
			kind: 'Open and close',
			alt: 'A button opens a dialog above an inactive page, and closing returns focus to the button.',
			h: 190,
			nodes: [
				{ id: 'page', label: 'Page', x: 120, y: 95, w: 220, h: 170, shape: 'boundary' },
				{ id: 'btn', label: 'Delete…', x: 120, y: 105, w: 110, fill: 'sky' },
				{
					id: 'dlg',
					label: 'Are you sure?\nCancel · Delete',
					x: 380,
					y: 95,
					w: 160,
					h: 90,
					fill: 'yellow'
				}
			],
			edges: [{ from: 'btn', to: 'dlg' }],
			steps: [
				{
					title: 'The trigger',
					say: 'The page is normal and the dialog is not there yet.',
					detail:
						'Before opening, remember which element had focus. In most cases that is the button that was pressed, and it is where the user expects to be once the dialog is gone.',
					hide: ['dlg'],
					light: ['btn']
				},
				{
					title: 'Open above the page',
					say: 'The dialog takes focus and the page behind is inactive.',
					detail:
						'Tab stays inside the dialog and clicks do not reach the page. Background scrolling is locked, and the dialog is labelled by its heading so it is announced properly.',
					send: [['btn', 'dlg']],
					light: ['dlg']
				},
				{
					title: 'Close and return',
					say: 'Cancel or Escape closes it and focus goes back.',
					detail:
						'The owner of the open state is told that a close was requested and decides. That allows a warning about unsaved work instead of silently throwing the input away.',
					hide: ['dlg'],
					light: ['btn']
				}
			]
		}
	},
	{
		id: 'design-data-table',
		title: 'Data table',
		summary:
			'Thousands of rows with a fixed header and custom cells. Only the rows in view are created, with empty space standing in for the others.',
		points: [
			['Virtualisation', 'render the visible rows plus a few extra.'],
			['Spacers', 'keep the scrollbar the size of the whole list.'],
			['Stable row id', 'never use the position, which changes when sorting.'],
			['Semantic table', 'keep real headers, and tell screen readers the true row count.']
		],
		tip: 'Try paging first. Virtualise when people really need one long scroll.',
		links: [...exercise('data-table'), apg('table', 'table')],
		sketch: {
			kind: 'Virtual window',
			alt: 'A table shows rows 1 to 3 while a spacer stands for the rest. After scrolling it shows rows 501 to 503.',
			h: 230,
			nodes: [
				{ id: 'head', label: 'Header', x: 240, y: 26, w: 260, h: 36, fill: 'yellow' },
				{ id: 'r1', label: 'Row 1', x: 240, y: 74, w: 260, h: 36, fill: 'sky' },
				{ id: 'r2', label: 'Row 2', x: 240, y: 116, w: 260, h: 36, fill: 'sky' },
				{ id: 'r3', label: 'Row 3', x: 240, y: 158, w: 260, h: 36, fill: 'sky' },
				{ id: 'rest', label: 'empty spacer', x: 240, y: 204, w: 260, h: 36 }
			],
			edges: [],
			steps: [
				{
					title: 'Only what fits',
					say: 'Ten thousand rows of data, a handful in the page.',
					detail:
						'The row height and the height of the scrolling area say how many rows can be seen. Only those are created, so the first paint is as quick as for a tiny table.',
					light: ['r1', 'r2', 'r3']
				},
				{
					title: 'Reserve the height',
					say: 'A spacer stands for all the rows that are not there.',
					detail:
						'Its height equals the missing rows multiplied by the row height. The scrollbar behaves as if everything exists, and a second spacer appears above once you scroll down.',
					light: ['rest']
				},
				{
					title: 'Scroll and reuse',
					say: 'Scroll down and the same slots show later rows.',
					detail:
						'The scroll position gives the first visible index. A few extra rows above and below hide the work during fast scrolling, and the header stays fixed with sticky positioning.',
					set: { r1: 'Row 501', r2: 'Row 502', r3: 'Row 503' },
					light: ['head']
				}
			]
		}
	},
	{
		id: 'design-poll-widget',
		title: 'Embeddable poll widget',
		summary:
			'A poll that other websites can drop into an article. An iframe keeps its styles and scripts apart from the host page, and the server owns the counts.',
		points: [
			['Iframe embed', 'one line to paste, isolated from the host page.'],
			['Server counts', 'the browser never decides the totals.'],
			['Anonymous voter id', 'stops casual double voting, not a determined cheat.'],
			['Reveal after voting', 'results do not sway the choice.']
		],
		tip: 'Code that runs on someone else’s site should be small, isolated and unable to break it.',
		links: exercise('poll-widget'),
		sketch: {
			kind: 'Embedded widget',
			alt: 'A host website contains the poll in an iframe. The poll sends votes to the poll server and receives counts.',
			h: 150,
			nodes: [
				{ id: 'host', label: 'Host website', x: 125, y: 75, w: 240, h: 140, shape: 'boundary' },
				{ id: 'poll', label: 'Poll iframe', x: 125, y: 85, w: 130, fill: 'sky' },
				{ id: 'srv', label: 'Poll server', x: 400, y: 85, w: 130, fill: 'yellow' }
			],
			edges: [{ from: 'poll', to: 'srv' }],
			steps: [
				{
					title: 'Load inside a frame',
					say: 'The article loads the poll from your server in an iframe.',
					detail:
						'The host page and the widget cannot read each other’s styles or variables. Lazy loading the frame means a poll low on the page costs nothing until the reader gets near it.',
					send: [['srv', 'poll']],
					light: ['poll']
				},
				{
					title: 'Vote',
					say: 'The choice is shown at once and sent to the server.',
					detail:
						'The request carries the option and an anonymous id. The server records one vote per id and option, so a retried request or a double click does not count twice.',
					send: [['poll', 'srv']]
				},
				{
					title: 'Show the real counts',
					say: 'The server returns the totals and the bars fill in.',
					detail:
						'Counts are kept ready in a fast store instead of being added up on every view. The server’s numbers replace the optimistic guess, including votes from other readers.',
					send: [['srv', 'poll']],
					set: { poll: 'Yes 62%\nNo 38%' }
				}
			]
		}
	},
	{
		id: 'list-virtualization',
		part: 'Front end techniques',
		title: 'List virtualisation',
		summary:
			'Show a very long list or grid by creating only the items near the screen. The rest exist as data and empty space, so the page stays small however long the list is.',
		points: [
			['Window', 'the items in view, plus a few spare ones above and below.'],
			['Keep the height', 'padding or absolute positions stand in for missing items.'],
			['Recycle on scroll', 'items leaving the screen are removed as new ones enter.'],
			['The cost', 'find-in-page cannot see missing items, and varying heights must be measured.']
		],
		tip: 'Measure first. A list of a few hundred simple rows rarely needs this.',
		code: `const first = Math.floor(scrollTop / rowHeight);
const visible = Math.ceil(viewportHeight / rowHeight) + 1;
const rows = items.slice(first, first + visible);

// the full height keeps the scrollbar honest
list.style.height = \`\${items.length * rowHeight}px\`;
// each row sits where it would be if every row existed
row.style.transform = \`translateY(\${index * rowHeight}px)\`;`,
		links: [
			[
				'web.dev: virtualise long lists',
				'https://web.dev/articles/virtualize-long-lists-react-window'
			],
			[
				'CSS content-visibility',
				'https://developer.mozilla.org/en-US/docs/Web/CSS/content-visibility'
			]
		],
		sketch: {
			kind: 'Sliding window',
			alt: 'A viewport holds items 102 to 104. Scrolling changes which items fill it, with one spare item above and below.',
			h: 290,
			nodes: [
				{ id: 'view', label: 'Viewport', x: 240, y: 148, w: 300, h: 176, shape: 'boundary' },
				{ id: 'above', label: 'spare: item 101', x: 240, y: 28, w: 200, h: 34 },
				{ id: 'a', label: 'Item 102', x: 240, y: 108, w: 200, h: 34, fill: 'sky' },
				{ id: 'b', label: 'Item 103', x: 240, y: 154, w: 200, h: 34, fill: 'sky' },
				{ id: 'c', label: 'Item 104', x: 240, y: 200, w: 200, h: 34, fill: 'sky' },
				{ id: 'below', label: 'spare: item 105', x: 240, y: 266, w: 200, h: 34 }
			],
			edges: [],
			steps: [
				{
					title: 'Only these are real',
					say: 'Items 102 to 104 are in view, so only they are in the page.',
					detail:
						'The other items are still in the data, but no elements exist for them. The browser has far less to lay out and paint, and uses much less memory, which matters most on a cheap phone.',
					hide: ['above', 'below'],
					light: ['a', 'b', 'c']
				},
				{
					title: 'Scroll down',
					say: 'Item 105 comes into view and item 102 is removed.',
					detail:
						'The scroll position says which item is now first. The same small number of elements is kept at all times, so the thousandth screen costs no more to show than the first one did.',
					hide: ['above', 'below'],
					set: { a: 'Item 103', b: 'Item 104', c: 'Item 105' },
					light: ['c']
				},
				{
					title: 'Keep a few spare',
					say: 'Real lists also render a little beyond each edge.',
					detail:
						'This overscan covers fast scrolling, so the reader does not see blank gaps while new items are being made. More spare items means fewer gaps but more work, so keep the number small.',
					light: ['above', 'below']
				}
			]
		}
	}
];
