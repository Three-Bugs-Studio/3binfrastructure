import type { Topic } from './sketch';

const exercise = (slug: string): [string, string][] => [
	[
		'Practise this one at GreatFrontEnd',
		`https://www.greatfrontend.com/questions/system-design/${slug}`
	]
];

export const frontendApps: Topic[] = [
	{
		id: 'design-news-feed',
		part: 'Designing apps you know',
		title: 'A news feed, like Facebook',
		summary:
			'An endless list of posts that you can read, react to and add to. The hard parts are keeping a very long page fast and making your own actions feel instant.',
		points: [
			['Cursor pages', 'ask for posts after a marker, so new posts do not shift the pages.'],
			['Virtualised list', 'keep only the posts near the screen in the page.'],
			['Optimistic update', 'show the reaction at once, then accept what the server says.'],
			['Idempotency key', 'a retried “create post” does not create it twice.']
		],
		tip: 'Store each post once by id, and let every list hold ids. One edit then shows everywhere.',
		links: exercise('news-feed-facebook'),
		sketch: {
			kind: 'Data flow',
			alt: 'The feed screen reads from a client store. The store loads pages of posts from the server.',
			h: 120,
			nodes: [
				{ id: 'view', label: 'Feed screen', x: 70, y: 60, w: 120, fill: 'sky' },
				{ id: 'store', label: 'Post store', x: 240, y: 60, w: 110, fill: 'yellow' },
				{ id: 'api', label: 'Server', x: 410, y: 60, w: 100, fill: 'pink' }
			],
			edges: [
				{ from: 'view', to: 'store' },
				{ from: 'store', to: 'api' }
			],
			steps: [
				{
					title: 'Load a page',
					say: 'The store asks the server for the next posts after a cursor.',
					detail:
						'The reply holds some posts and a new cursor. The store saves each post by its id and adds the ids to the feed order. The next request starts from the new cursor when the reader nears the bottom.',
					send: [['store', 'api']]
				},
				{
					title: 'React at once',
					say: 'A tap on “like” updates the store before the server answers.',
					detail:
						'The screen redraws straight away, so the app feels quick on a slow network. The request goes out in the background. If it fails, the store puts the old value back and says so.',
					send: [['view', 'store']],
					light: ['store']
				},
				{
					title: 'Server has the last word',
					say: 'The server reply replaces the guess.',
					detail:
						'Other people may have reacted in the meantime, so the counts the server returns are used instead of the local ones. This keeps every device agreeing without reloading the whole feed.',
					send: [['api', 'store']],
					light: ['api']
				}
			]
		}
	},
	{
		id: 'design-pin-grid',
		title: 'An image grid, like Pinterest',
		summary:
			'Pictures of different heights packed into columns with no big gaps, loading more as you scroll. This layout is called masonry.',
		points: [
			['Shortest column', 'each new image goes where the page is least tall.'],
			['Known size', 'the server sends width and height, so space is reserved before loading.'],
			['Absolute positions', 'images move visually while their order in the page stays logical.'],
			['Responsive images', 'srcset lets a phone download a smaller file.']
		],
		tip: 'Send the dimensions with the data. A layout that waits for images to load will jump.',
		links: exercise('pinterest'),
		sketch: {
			kind: 'Masonry layout',
			alt: 'A new image is placed under the shortest of three columns.',
			h: 230,
			nodes: [
				{ id: 'a', label: 'Image 1', x: 80, y: 65, w: 120, h: 110, fill: 'sky' },
				{ id: 'b', label: 'Image 2', x: 240, y: 40, w: 120, h: 60, fill: 'mint' },
				{ id: 'c', label: 'Image 3', x: 400, y: 55, w: 120, h: 90, fill: 'pink' },
				{ id: 'd', label: 'New image', x: 240, y: 130, w: 120, h: 90, fill: 'yellow' }
			],
			edges: [],
			steps: [
				{
					title: 'One per column',
					say: 'The first images start the three columns.',
					detail:
						'Their heights are worked out from the width of a column and the shape of each picture. No image has to finish downloading for this, because its width and height arrived with the data.',
					hide: ['d'],
					light: ['a', 'b', 'c']
				},
				{
					title: 'Find the shortest',
					say: 'The middle column ends highest, so it has the most room.',
					detail:
						'The layout code keeps a running height for each column. Choosing the smallest one keeps the bottoms roughly level, which avoids one long column and two large empty areas.',
					hide: ['d'],
					light: ['b']
				},
				{
					title: 'Place the next image',
					say: 'The new image goes under it.',
					detail:
						'The image gets an exact position, and that column’s height grows by the image height plus the gap. Only images near the screen need to stay in the page on a very long feed.',
					light: ['d']
				}
			]
		}
	},
	{
		id: 'design-shared-docs',
		title: 'Shared documents, like Google Docs',
		summary:
			'Many people type in one document at the same time. Each copy responds instantly, and a server puts the changes into one order so everyone ends with the same text.',
		points: [
			['Local first', 'your typing appears before the network is involved.'],
			['Operations', 'send “insert this here”, not the whole document.'],
			['Operational transformation', 'adjusts a change so it still fits after someone else’s.'],
			['Revision numbers', 'a reconnecting client asks only for what it missed.']
		],
		tip: 'Never save the whole document on each keystroke: the last writer would erase everyone else.',
		links: exercise('collaborative-editor-google-docs'),
		sketch: {
			kind: 'Collaboration',
			alt: 'Two editors send changes to one server, which orders them and sends them to the other editor.',
			h: 120,
			nodes: [
				{ id: 'ann', label: 'Ann’s copy', x: 70, y: 60, w: 120, fill: 'sky' },
				{ id: 'srv', label: 'Server', x: 240, y: 60, w: 100, fill: 'yellow' },
				{ id: 'bo', label: 'Bo’s copy', x: 410, y: 60, w: 120, fill: 'mint' }
			],
			edges: [
				{ from: 'ann', to: 'srv' },
				{ from: 'bo', to: 'srv' }
			],
			steps: [
				{
					title: 'Both type',
					say: 'Ann and Bo edit at once, and each sees their own text immediately.',
					detail:
						'Each browser applies the change to its own copy and queues an operation to send. The operation records which revision it was written against, so the server knows what the author had seen.',
					send: [
						['ann', 'srv'],
						['bo', 'srv']
					]
				},
				{
					title: 'The server orders them',
					say: 'One change goes first and the other is adjusted to fit.',
					detail:
						'If Ann inserted five letters before the spot where Bo was typing, Bo’s position is moved along by five. Each accepted change gets the next revision number, which makes one shared history.',
					light: ['srv']
				},
				{
					title: 'Everyone converges',
					say: 'Each side receives the other change and the copies match.',
					detail:
						'A client also transforms incoming changes against its own unsent ones. Another family of methods, called CRDTs, reaches the same goal without needing a server to decide the order.',
					send: [
						['srv', 'ann'],
						['srv', 'bo']
					],
					light: ['ann', 'bo']
				}
			]
		}
	},
	{
		id: 'design-canvas-editor',
		title: 'A drawing tool, like Figma',
		summary:
			'Thousands of shapes that can be selected, dragged and undone. Every change goes through one path, which makes undo and sharing possible.',
		points: [
			['Commands', 'buttons, shortcuts and the mouse all ask for changes the same way.'],
			['Transaction', 'a whole drag is saved as one undo step.'],
			['Draw what is visible', 'skip shapes outside the viewport.'],
			['Spatial index', 'find the shape under the pointer without checking them all.']
		],
		tip: 'Keep temporary things, such as selection and zoom, apart from the saved document.',
		links: exercise('design-drawing-tool-figma-canva'),
		sketch: {
			kind: 'One-way flow',
			alt: 'The canvas sends a command, the command updates the document, and the document redraws the canvas. History records each change.',
			h: 190,
			nodes: [
				{ id: 'view', label: 'Canvas', x: 70, y: 50, w: 110, fill: 'sky' },
				{ id: 'cmd', label: 'Command', x: 240, y: 50, w: 110, fill: 'yellow' },
				{ id: 'doc', label: 'Document', x: 410, y: 50, w: 110, fill: 'mint' },
				{ id: 'undo', label: 'Undo history', x: 410, y: 150, w: 120, fill: 'pink' }
			],
			edges: [
				{ from: 'view', to: 'cmd' },
				{ from: 'cmd', to: 'doc' },
				{ from: 'doc', to: 'undo' }
			],
			steps: [
				{
					title: 'Ask for a change',
					say: 'Dragging a shape issues a “move” command.',
					detail:
						'While the pointer is still down, only a preview is drawn, at most once per animation frame. The saved document is not rewritten hundreds of times for one movement of the hand.',
					send: [['view', 'cmd']]
				},
				{
					title: 'Commit once',
					say: 'On release, the move is checked and applied to the document.',
					detail:
						'The command becomes concrete operations on shape ids, such as new x and y values. If any part is invalid, nothing is applied, so the document is never left half changed.',
					send: [['cmd', 'doc']],
					light: ['doc']
				},
				{
					title: 'Remember how to go back',
					say: 'History stores the change as a single step.',
					detail:
						'The entry keeps what is needed to reverse and repeat the operations. One press of undo puts the shape back where the drag started, not one pixel back along the way.',
					send: [['doc', 'undo']],
					light: ['undo']
				}
			]
		}
	},
	{
		id: 'design-video-streaming',
		title: 'Video streaming, like Netflix',
		summary:
			'Browse a catalogue, then press play. Pages come from the app’s API, while the video itself comes in small pieces from a content delivery network.',
		points: [
			['Segments', 'the video is cut into pieces a few seconds long.'],
			['Adaptive bitrate', 'the player picks a quality for each piece from the network speed.'],
			['Manifest', 'a list of the available qualities, languages and pieces.'],
			['Short-lived access', 'playback links expire, and protected video needs a licence.']
		],
		tip: 'Start at a modest quality and step up. A quick start matters more than a sharp first second.',
		links: exercise('video-streaming-netflix'),
		sketch: {
			kind: 'Playback path',
			alt: 'The player gets a manifest from the API, then downloads video segments from a CDN.',
			h: 190,
			nodes: [
				{ id: 'play', label: 'Player', x: 80, y: 95, w: 110, fill: 'sky' },
				{ id: 'api', label: 'API', x: 380, y: 45, w: 110, fill: 'yellow' },
				{ id: 'cdn', label: 'Video CDN', x: 380, y: 145, w: 110, fill: 'pink' }
			],
			edges: [
				{ from: 'play', to: 'api' },
				{ from: 'play', to: 'cdn' }
			],
			steps: [
				{
					title: 'Ask to play',
					say: 'The player asks the API for permission and a manifest.',
					detail:
						'The API checks the account and returns where the manifest is. The catalogue pages never need this, so they stay fast and can be rendered on the server and cached.',
					send: [['play', 'api']],
					light: ['api']
				},
				{
					title: 'Fetch pieces',
					say: 'Video pieces come from a server near the viewer.',
					detail:
						'The player downloads a few seconds ahead into a buffer using HLS or DASH. It drops pieces already watched, so a long film does not slowly fill the memory of the device.',
					send: [['cdn', 'play']],
					light: ['cdn']
				},
				{
					title: 'Adapt the quality',
					say: 'The network slows, so the next piece is a smaller one.',
					detail:
						'Each segment exists in several bitrates. The player watches download speed and how full the buffer is, then chooses the next one. Playback continues, a little softer, instead of stopping.',
					set: { play: 'Player\nlower quality' },
					send: [['cdn', 'play']]
				}
			]
		}
	},
	{
		id: 'design-online-shop',
		title: 'An online shop, like Amazon',
		summary:
			'List products, fill a cart and check out. Product pages must be quick and findable by search engines, and money must be handled by the server.',
		points: [
			['Server rendering', 'product and listing pages arrive as readable HTML.'],
			['Server totals', 'the server prices the cart, never trusting numbers from the browser.'],
			['Tokenised payment', 'card details go to the payment provider, not your server.'],
			['Persisted cart', 'it survives a refresh and can follow a signed-in user.']
		],
		tip: 'Keep personal and payment details out of URLs and analytics.',
		links: exercise('e-commerce-amazon'),
		sketch: {
			kind: 'Checkout flow',
			alt: 'The browser adds items to a cart on the server, pays through a payment provider with a token, and places the order.',
			h: 190,
			nodes: [
				{ id: 'web', label: 'Browser', x: 80, y: 95, w: 110, fill: 'sky' },
				{ id: 'shop', label: 'Shop server', x: 380, y: 45, w: 130, fill: 'yellow' },
				{ id: 'pay', label: 'Payment\nprovider', x: 380, y: 145, w: 130, h: 60, fill: 'pink' }
			],
			edges: [
				{ from: 'web', to: 'shop' },
				{ from: 'web', to: 'pay' }
			],
			steps: [
				{
					title: 'Fill the cart',
					say: 'Add a product and the server returns the updated cart.',
					detail:
						'The browser sends a product id and a quantity, not a price. The server looks up the current price and stock, then returns the cart with totals that the page simply displays.',
					send: [['web', 'shop']]
				},
				{
					title: 'Hand over the card',
					say: 'Card details go straight to the payment provider.',
					detail:
						'The provider’s own form collects the card number and returns a token that stands for it. Your code and your logs never hold the number, which also reduces the compliance work.',
					send: [['web', 'pay']],
					light: ['pay']
				},
				{
					title: 'Place the order',
					say: 'The shop receives the token and the address, then confirms.',
					detail:
						'The server recalculates the total, charges through the provider and records the order once, even if the button was pressed twice. Guests can do all of this without making an account.',
					send: [['web', 'shop']],
					light: ['shop']
				}
			]
		}
	},
	{
		id: 'design-chat',
		title: 'Chat, like Messenger',
		summary:
			'Messages appear as soon as you send them and survive a lost connection. The screen reads from a database in the browser, and a sync layer talks to the server.',
		points: [
			['Outbox', 'unsent messages are saved and sent in order when back online.'],
			['Client id', 'the server uses it to ignore a repeat of the same message.'],
			['WebSocket', 'the server pushes new messages without being asked.'],
			['Catch up', 'after reconnecting, ask for everything after the last event seen.']
		],
		tip: 'Show the honest state of every message: sending, sent or failed.',
		links: exercise('chat-application-messenger'),
		sketch: {
			kind: 'Offline first',
			alt: 'The chat screen writes to a local database. A sync layer sends queued messages to the chat server.',
			h: 120,
			nodes: [
				{ id: 'ui', label: 'Chat screen', x: 65, y: 60, w: 110, fill: 'sky' },
				{ id: 'db', label: 'Local DB', x: 240, y: 60, w: 100, h: 74, shape: 'db', fill: 'mint' },
				{ id: 'srv', label: 'Chat server', x: 415, y: 60, w: 110, fill: 'pink' }
			],
			edges: [
				{ from: 'ui', to: 'db' },
				{ from: 'db', to: 'srv' }
			],
			steps: [
				{
					title: 'Save locally first',
					say: 'Your message is stored in the browser and shown at once.',
					detail:
						'The message gets a client id and the status “sending”. It lives in IndexedDB, so closing the tab or losing signal does not lose it. The screen simply redraws from that database.',
					send: [['ui', 'db']],
					light: ['db']
				},
				{
					title: 'Send when possible',
					say: 'The sync layer sends the queue to the server.',
					detail:
						'If the connection drops, it retries with growing pauses and some randomness, so thousands of clients do not return in the same instant. A repeated send keeps the same client id.',
					send: [['db', 'srv']]
				},
				{
					title: 'Confirm and receive',
					say: 'The server acknowledges, and replies arrive the same way.',
					detail:
						'The acknowledgement gives the message its server id and order, and the status becomes “sent”. Incoming events are written to the database too, so there is only one source for the screen.',
					send: [['srv', 'db']],
					light: ['ui']
				}
			]
		}
	},
	{
		id: 'design-photo-sharing',
		title: 'Photo sharing, like Instagram',
		summary:
			'Browse a feed of photos and post your own. Large files go straight to file storage, and the app server only records what was uploaded.',
		points: [
			['Presigned URL', 'a short-lived link that allows one upload to storage.'],
			['Variants', 'the same photo is saved in several sizes and modern formats.'],
			['Lazy loading', 'off-screen photos wait, the first visible one does not.'],
			['Edit before upload', 'crop and filters run on a canvas in the browser.']
		],
		tip: 'Do not push big files through your app server when storage can receive them directly.',
		links: exercise('photo-sharing-instagram'),
		sketch: {
			kind: 'Upload flow',
			alt: 'The browser asks the app server for an upload link, uploads to storage, then creates the post.',
			h: 190,
			nodes: [
				{ id: 'web', label: 'Browser', x: 80, y: 95, w: 110, fill: 'sky' },
				{ id: 'api', label: 'App server', x: 380, y: 45, w: 130, fill: 'yellow' },
				{ id: 'file', label: 'File storage', x: 380, y: 145, w: 130, fill: 'mint' }
			],
			edges: [
				{ from: 'web', to: 'api' },
				{ from: 'web', to: 'file' }
			],
			steps: [
				{
					title: 'Ask for a link',
					say: 'The browser asks permission to upload one photo.',
					detail:
						'The server checks who is asking and the file type and size, then returns a link that works for a few minutes. Storage credentials are never given to the browser.',
					send: [['web', 'api']]
				},
				{
					title: 'Upload directly',
					say: 'The photo goes straight to file storage.',
					detail:
						'The browser sends the bytes with the link and can show progress and retry. Storage or a worker then makes the smaller sizes that other people will download.',
					send: [['web', 'file']],
					light: ['file']
				},
				{
					title: 'Create the post',
					say: 'The post refers to the uploaded photo by id.',
					detail:
						'The browser sends the caption and media ids. The server accepts only files that belong to this user and finished processing, and one idempotency key stops duplicate posts.',
					send: [['web', 'api']],
					light: ['api']
				}
			]
		}
	},
	{
		id: 'design-music-player',
		title: 'A music player, like Spotify',
		summary:
			'Music keeps playing while you move between pages, and the queue survives a refresh. The player lives outside the routed pages.',
		points: [
			['App shell', 'the player stays mounted while screens change inside it.'],
			['Queue snapshot', 'the list being played is copied, so browsing does not alter it.'],
			['Checkpoint', 'the track and position are saved every so often.'],
			['Autoplay rules', 'browsers may block sound until the user has clicked.']
		],
		tip: 'Put audio above the router. A player inside a page stops when the page goes away.',
		links: exercise('music-streaming-spotify'),
		sketch: {
			kind: 'Component layout',
			alt: 'Pages change inside the app shell while a playback controller outside them drives the audio element and saves progress.',
			h: 190,
			nodes: [
				{ id: 'page', label: 'Current page', x: 80, y: 45, w: 130, fill: 'sky' },
				{ id: 'ctl', label: 'Playback\ncontroller', x: 240, y: 135, w: 120, h: 60, fill: 'yellow' },
				{ id: 'audio', label: 'Audio', x: 420, y: 90, w: 90, fill: 'pink' },
				{ id: 'save', label: 'Saved state', x: 70, y: 155, w: 120, fill: 'mint' }
			],
			edges: [
				{ from: 'page', to: 'ctl' },
				{ from: 'ctl', to: 'audio' },
				{ from: 'ctl', to: 'save' }
			],
			steps: [
				{
					title: 'Press play',
					say: 'A page tells the controller what to play.',
					detail:
						'The controller builds the queue from the playlist or album, asks for a short-lived stream link and hands it to an audio element. The page itself holds no audio.',
					send: [
						['page', 'ctl'],
						['ctl', 'audio']
					]
				},
				{
					title: 'Change page',
					say: 'The page is replaced and the music carries on.',
					detail:
						'Only the content inside the shell is swapped by the router. The controller and audio element were never part of that content, so nothing about playback is torn down.',
					set: { page: 'Another page' },
					light: ['ctl', 'audio']
				},
				{
					title: 'Save the position',
					say: 'Progress is written down so a refresh can resume.',
					detail:
						'The track id, position and queue are saved to IndexedDB at intervals and when the tab is hidden. After a reload they are restored, paused until the user presses play.',
					send: [['ctl', 'save']],
					light: ['save']
				}
			]
		}
	},
	{
		id: 'design-video-call',
		title: 'Group video calls, like Zoom',
		summary:
			'Several people send and receive live video. WebRTC carries the media, a signalling connection sets it up, and a forwarding server avoids everyone uploading to everyone.',
		points: [
			['Signalling', 'swaps connection details, usually over a WebSocket.'],
			['SFU', 'a server that forwards each stream to those who need it.'],
			['Simulcast', 'send several qualities so each viewer gets one that fits.'],
			['STUN and TURN', 'help connect through home and office networks.']
		],
		tip: 'When bandwidth drops, protect the sound first. People forgive blurry video, not missing words.',
		links: exercise('video-conferencing-zoom'),
		sketch: {
			kind: 'Media routing',
			alt: 'Your browser sets up the call through a signalling server and sends media once to a forwarding server, which sends it to others.',
			h: 190,
			nodes: [
				{ id: 'me', label: 'You', x: 70, y: 145, w: 100, fill: 'sky' },
				{ id: 'sig', label: 'Signalling', x: 240, y: 40, w: 120, fill: 'yellow' },
				{ id: 'sfu', label: 'SFU', x: 240, y: 145, w: 100, fill: 'pink' },
				{ id: 'peer', label: 'Others', x: 410, y: 145, w: 100, fill: 'mint' }
			],
			edges: [
				{ from: 'me', to: 'sig' },
				{ from: 'me', to: 'sfu' },
				{ from: 'sfu', to: 'peer' }
			],
			steps: [
				{
					title: 'Set up the call',
					say: 'Signalling agrees how the two sides will connect.',
					detail:
						'The browser describes what it can send and receive and which network paths might work. WebRTC does not define this exchange, so the application provides it, commonly with a WebSocket.',
					send: [['me', 'sig']],
					light: ['sig']
				},
				{
					title: 'Upload once',
					say: 'Your video goes to the forwarding server one time.',
					detail:
						'Without it, each person would send a separate copy to every other person, which a home connection cannot manage in a large meeting. The SFU forwards without remixing the video.',
					send: [['me', 'sfu']],
					light: ['sfu']
				},
				{
					title: 'Fan out',
					say: 'Each viewer gets a quality that suits their screen and network.',
					detail:
						'A large speaker tile can receive the high quality layer, small tiles a low one, and hidden people none. Screen sharing usually gets priority because text must stay readable.',
					send: [['sfu', 'peer']],
					light: ['peer']
				}
			]
		}
	},
	{
		id: 'design-spreadsheet',
		title: 'A shared spreadsheet, like Google Sheets',
		summary:
			'A huge, mostly empty grid with formulas, edited by several people. Store only the cells in use, draw only the ones on screen, and recalculate only what changed.',
		points: [
			['Sparse storage', 'empty cells take no memory.'],
			['Dependency graph', 'records which cells depend on which.'],
			['Web Worker', 'heavy recalculation runs without freezing typing.'],
			['Virtualised grid', 'rows and columns off screen are not in the page.']
		],
		tip: 'A million empty cells should cost nothing. Pay only for what someone typed or can see.',
		links: exercise('collaborative-spreadsheet-google-sheets'),
		sketch: {
			kind: 'Dependency graph',
			alt: 'Changing cell A1 recalculates B1, which depends on it, and then C1, which depends on B1.',
			h: 150,
			nodes: [
				{ id: 'a', label: 'A1\n10', x: 75, y: 50, w: 100, fill: 'sky' },
				{ id: 'b', label: 'B1 = A1×2\n20', x: 240, y: 50, w: 120, fill: 'yellow' },
				{ id: 'c', label: 'C1 = B1+1\n21', x: 410, y: 50, w: 120, fill: 'mint' },
				{ id: 'd', label: 'D1\n7', x: 75, y: 120, w: 100 }
			],
			edges: [
				{ from: 'a', to: 'b' },
				{ from: 'b', to: 'c' }
			],
			steps: [
				{
					title: 'Edit one cell',
					say: 'A1 changes from 10 to 50.',
					detail:
						'The typed value is stored and sent to other editors as an operation on that cell. The graph shows which formulas read A1, directly or through another cell.',
					set: { a: 'A1\n50' },
					light: ['a']
				},
				{
					title: 'Follow the dependents',
					say: 'B1 reads A1, so it is calculated again.',
					detail:
						'Cells are recalculated in dependency order, so each formula sees fresh inputs. A formula that depends on itself would loop forever and must be reported as a cycle error.',
					set: { a: 'A1\n50', b: 'B1 = A1×2\n100' },
					send: [['a', 'b']]
				},
				{
					title: 'Leave the rest alone',
					say: 'C1 updates too, while D1 is never touched.',
					detail:
						'D1 does not depend on the change, so no work is spent on it. In a sheet with thousands of formulas this is the difference between instant editing and a frozen tab.',
					set: { a: 'A1\n50', b: 'B1 = A1×2\n100', c: 'C1 = B1+1\n101' },
					send: [['b', 'c']]
				}
			]
		}
	}
];
