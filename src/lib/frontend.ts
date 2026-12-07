import { frontendApps } from './frontend-apps.ts';
import { frontendComponents } from './frontend-components.ts';
import type { Topic } from './sketch';

const airbnb: Topic[] = [
	{
		id: 'airbnb-typescript-react',
		part: 'Inside Airbnb’s frontend stack',
		title: 'TypeScript and React',
		summary:
			'TypeScript is the language and React draws the pages. A page is a tree of components, and static types check what each component passes to the next before the code ships.',
		points: [
			['TypeScript', 'JavaScript with static types, used across the codebase.'],
			['React', 'you describe what the screen should show, and it updates the page to match.'],
			[
				'ts-migrate',
				'Airbnb’s open source tool that turns a JavaScript project into one that compiles as TypeScript, ready to be tightened up.'
			]
		],
		tip: 'Type the data at the edges first. Wrong shapes usually enter a frontend through API responses and props.',
		code: `type ListingCardProps = { title: string; pricePerNight: number };

function ListingCard({ title, pricePerNight }: ListingCardProps) {
  return <article>{title}: \${pricePerNight} a night</article>;
}`,
		links: [
			['ts-migrate', 'https://github.com/airbnb/ts-migrate'],
			['React documentation', 'https://react.dev/learn']
		],
		sketch: {
			kind: 'Component tree',
			alt: 'A page component passes typed props to a search bar and a listing card. The type checker catches a wrong value before release.',
			h: 190,
			nodes: [
				{ id: 'page', label: 'SearchPage', x: 240, y: 35, w: 150, fill: 'sky' },
				{ id: 'bar', label: 'SearchBar', x: 110, y: 145, w: 140, fill: 'yellow' },
				{ id: 'card', label: 'ListingCard', x: 370, y: 145, w: 140, fill: 'mint' }
			],
			edges: [
				{ from: 'page', to: 'bar' },
				{ from: 'page', to: 'card', label: 'props' }
			],
			steps: [
				{
					title: 'A tree of components',
					say: 'The page is built from smaller components.',
					detail:
						'Each component is a function that returns part of the screen. SearchPage does not draw every pixel itself. It places a SearchBar and a ListingCard, and each of those owns its own markup and behaviour.',
					light: ['page']
				},
				{
					title: 'Props flow down',
					say: 'The parent hands data to its children as props.',
					detail:
						'The listing card receives a title and a price per night. Data moves one way, from parent to child, so when a value on screen looks wrong you can follow it upwards to the place that supplied it.',
					send: [
						['page', 'bar'],
						['page', 'card']
					]
				},
				{
					title: 'Types catch mistakes',
					say: 'Pass the price as text and the type checker complains.',
					detail:
						'The props type says pricePerNight is a number. Passing a string fails the type check in the editor and in CI, so the mistake is fixed by the person who made it instead of showing up as a broken price to a guest.',
					send: [['page', 'card']],
					set: { card: 'ListingCard\ntype error' },
					down: ['card']
				}
			]
		}
	},
	{
		id: 'airbnb-routing-state',
		title: 'React Router and Redux',
		summary:
			'React Router decides which screen to show for a URL without reloading the whole page. Redux keeps shared state in one store that components read from and send actions to.',
		points: [
			['Client-side routing', 'the browser swaps the screen in place when the URL changes.'],
			['Code splitting', 'each route loads its own bundle, only when someone visits it.'],
			['Store', 'one object holding the state that many screens share.'],
			['Action and reducer', 'an action says what happened, a reducer returns the new state.']
		],
		tip: 'Keep only shared data in the store. A value used by one component can stay in that component.',
		links: [
			['Rearchitecting Airbnb’s frontend', 'https://medium.com/airbnb-engineering/5e213efc24d2'],
			['React Router', 'https://reactrouter.com'],
			['Redux', 'https://redux.js.org']
		],
		sketch: {
			kind: 'Data flow',
			alt: 'A URL goes to the router, which picks a screen. The screen sends an action to the Redux store, and the store sends new state back.',
			h: 190,
			nodes: [
				{ id: 'url', label: 'URL', x: 55, y: 45, w: 80 },
				{ id: 'router', label: 'Router', x: 195, y: 45, w: 100, fill: 'yellow' },
				{ id: 'screen', label: 'Screen', x: 370, y: 45, w: 110, fill: 'sky' },
				{ id: 'store', label: 'Redux store', x: 370, y: 150, w: 130, fill: 'pink' }
			],
			edges: [
				{ from: 'url', to: 'router' },
				{ from: 'router', to: 'screen' },
				{ from: 'screen', to: 'store', label: 'action / state', plain: true }
			],
			steps: [
				{
					title: 'The URL picks a screen',
					say: 'The router matches the address to a screen and shows it.',
					detail:
						'Clicking a listing changes the URL, and React Router renders the matching screen in the browser. There is no full page reload, so the header and anything already in memory stay where they are.',
					send: [
						['url', 'router'],
						['router', 'screen']
					]
				},
				{
					title: 'Send an action',
					say: 'Tapping the heart sends an action to the store.',
					detail:
						'The screen does not edit shared data directly. It dispatches a small object such as "listing saved", and a reducer works out the next state from the old state and that action, which makes every change traceable.',
					send: [['screen', 'store']],
					light: ['store']
				},
				{
					title: 'Screens update',
					say: 'Every screen reading that state redraws with the new value.',
					detail:
						'Because the saved listings live in one store, the search results and the wishlist screen agree with each other. Components subscribe to the parts they need and redraw only when those parts change.',
					send: [['store', 'screen']],
					light: ['screen']
				}
			]
		}
	},
	{
		id: 'airbnb-linaria',
		title: 'Styling with Linaria',
		summary:
			'Linaria lets you write CSS next to the component, then moves it into ordinary CSS files at build time. Airbnb moved to it from react-with-styles for performance and a better developer experience.',
		points: [
			['CSS-in-JS', 'styles are written in the same file as the component.'],
			[
				'Zero runtime',
				'the browser gets plain CSS, so no JavaScript builds styles while it renders.'
			],
			['Migration', 'new code used Linaria, and codemods helped move older code.']
		],
		tip: 'If a style is known when you build, do not make the visitor’s browser compute it.',
		code: `import { css } from '@linaria/core';

const title = css\`
  font-size: 22px;
  font-weight: 600;
\`;

<h1 className={title}>Stays in Hanoi</h1>;`,
		links: [
			['Airbnb’s trip to Linaria', 'https://medium.com/airbnb-engineering/dc169230bd12'],
			['Linaria', 'https://github.com/callstack/linaria']
		],
		sketch: {
			kind: 'Build pipeline',
			alt: 'The build reads a component with its styles and writes a CSS file and a JavaScript file, which the browser loads.',
			h: 190,
			nodes: [
				{ id: 'src', label: 'Component\n+ styles', x: 65, y: 95, w: 110, h: 60, fill: 'sky' },
				{ id: 'build', label: 'Build', x: 205, y: 95, w: 80, fill: 'yellow' },
				{ id: 'css', label: 'CSS file', x: 345, y: 40, w: 100, fill: 'pink' },
				{ id: 'js', label: 'JS file', x: 345, y: 150, w: 100 },
				{ id: 'web', label: 'Browser', x: 440, y: 95, w: 70, fill: 'mint' }
			],
			edges: [
				{ from: 'src', to: 'build' },
				{ from: 'build', to: 'css' },
				{ from: 'build', to: 'js' },
				{ from: 'css', to: 'web' },
				{ from: 'js', to: 'web' }
			],
			steps: [
				{
					title: 'Write them together',
					say: 'The developer writes the component and its styles in one file.',
					detail:
						'The css tag marks a block of real CSS and gives back a class name. Keeping it beside the markup means that deleting a component also deletes its styles, so unused rules do not pile up.',
					light: ['src'],
					hide: ['css', 'js']
				},
				{
					title: 'Extract at build time',
					say: 'The build pulls the styles out into a CSS file.',
					detail:
						'Linaria evaluates the styles while the site is being built and replaces each block with its class name. The result is a normal stylesheet and a smaller piece of JavaScript with no styling work left in it.',
					send: [
						['src', 'build'],
						['build', 'css'],
						['build', 'js']
					]
				},
				{
					title: 'Browser just applies CSS',
					say: 'The browser downloads plain CSS and applies it.',
					detail:
						'Nothing has to generate style rules while the page renders, which saves work on slow phones. The CSS file can also be cached separately from the scripts, and critical rules can be sent with server-rendered pages.',
					send: [['css', 'web']],
					light: ['web']
				}
			]
		}
	},
	{
		id: 'airbnb-data',
		title: 'GraphQL and Niobe',
		summary:
			'GraphQL is a typed API layer: the screen asks for exactly the fields it needs in one request. Niobe is Airbnb’s in-house GraphQL tooling, reported to have taken over from Apollo as the data client.',
		points: [
			['Schema', 'a typed list of everything that can be asked for.'],
			['Query', 'names the fields one screen needs, and nothing more.'],
			[
				'Niobe',
				'internal to Airbnb. Older Airbnb posts describe Apollo, and we found no Airbnb post confirming the switch on web.'
			]
		],
		tip: 'Let each component declare the data it shows, so removing the component also removes the request for it.',
		code: `query ListingCard($id: ID!) {
  listing(id: $id) {
    title
    pricePerNight
    rating
  }
}`,
		links: [
			[
				'Reconciling GraphQL and Thrift at Airbnb',
				'https://medium.com/airbnb-engineering/reconciling-graphql-and-thrift-at-airbnb-a97e8d290712'
			],
			['Learn GraphQL', 'https://graphql.org/learn/']
		],
		sketch: {
			kind: 'Request flow',
			alt: 'A screen sends one query to a GraphQL API, which collects data from the listing and review services and returns one answer.',
			h: 190,
			nodes: [
				{ id: 'screen', label: 'Screen', x: 60, y: 95, w: 100, fill: 'sky' },
				{ id: 'api', label: 'GraphQL\nAPI', x: 235, y: 95, w: 100, h: 60, fill: 'pink' },
				{ id: 'list', label: 'Listings', x: 410, y: 40, w: 100, fill: 'mint' },
				{ id: 'rev', label: 'Reviews', x: 410, y: 150, w: 100, fill: 'yellow' }
			],
			edges: [
				{ from: 'screen', to: 'api', label: 'query' },
				{ from: 'api', to: 'list' },
				{ from: 'api', to: 'rev' }
			],
			steps: [
				{
					title: 'Ask once',
					say: 'The screen sends one query naming the fields it wants.',
					detail:
						'Instead of calling a separate endpoint for the listing and another for its rating, the screen describes the whole shape it needs. The schema tells the tooling which fields exist and what types they have.',
					send: [['screen', 'api']],
					light: ['screen']
				},
				{
					title: 'The API gathers data',
					say: 'The API collects the pieces from the services behind it.',
					detail:
						'Each field has a resolver that knows where its value lives. The listing details and the review score can come from different services, and the screen does not need to know that or change when it moves.',
					send: [
						['api', 'list'],
						['api', 'rev']
					]
				},
				{
					title: 'One shaped answer',
					say: 'The reply has the same shape as the question.',
					detail:
						'The client receives only the requested fields, which keeps the payload small. A data client also caches the result by object id, so opening the same listing again can show it before the network replies.',
					light: ['api', 'screen']
				}
			]
		}
	},
	{
		id: 'airbnb-translations',
		title: 'Translations with Polyglot.js',
		summary:
			'Polyglot.js is Airbnb’s small internationalisation helper. Code asks for a phrase by key, and Polyglot fills in the values and picks the right plural form for the language.',
		points: [
			['Phrases', 'a dictionary of keys and text for one language.'],
			['Interpolation', '%{name} is replaced with the value you pass in.'],
			[
				'Plurals',
				'forms are separated by four bars, and smart_count chooses one using the language’s rules.'
			]
		],
		tip: 'Never build a sentence by joining strings. Word order and plural rules differ between languages.',
		code: `const polyglot = new Polyglot({ locale: 'en' });
polyglot.extend({ nights: '%{smart_count} night |||| %{smart_count} nights' });

polyglot.t('nights', { smart_count: 1 }); // "1 night"
polyglot.t('nights', { smart_count: 3 }); // "3 nights"`,
		links: [['Polyglot.js', 'https://github.com/airbnb/polyglot.js']],
		sketch: {
			kind: 'Lookup',
			alt: 'Code asks Polyglot for a key and a count, Polyglot reads the phrase list and returns the finished text.',
			h: 190,
			nodes: [
				{ id: 'code', label: "t('nights')\ncount 3", x: 75, y: 55, w: 130, h: 60, fill: 'sky' },
				{ id: 'poly', label: 'Polyglot', x: 245, y: 55, w: 100, fill: 'yellow' },
				{ id: 'dict', label: 'Phrases', x: 410, y: 55, w: 100, shape: 'db', h: 70, fill: 'mint' },
				{ id: 'out', label: '…', x: 245, y: 150, w: 130, fill: 'pink' }
			],
			edges: [
				{ from: 'code', to: 'poly' },
				{ from: 'poly', to: 'dict' },
				{ from: 'poly', to: 'out' }
			],
			steps: [
				{
					title: 'Ask by key',
					say: 'The code asks for a phrase by its key, not by English text.',
					detail:
						'The component calls t with the key nights and a count of 3. It holds no sentence of its own, so adding a language means adding a phrase file and leaving the components exactly as they were.',
					send: [['code', 'poly']],
					light: ['code']
				},
				{
					title: 'Look up the phrase',
					say: 'Polyglot reads the phrase for the current language.',
					detail:
						'The English entry holds two forms separated by four bars: one night and many nights. Other languages may need one form or several, and the locale tells Polyglot which plural rule to apply.',
					send: [['poly', 'dict']],
					light: ['dict']
				},
				{
					title: 'Fill and pick',
					say: 'It picks the plural form and drops the number in.',
					detail:
						'With a count of 3 in English, Polyglot chooses the plural form and replaces %{smart_count} with the number. The component receives a finished string that it can put straight on the page.',
					send: [['poly', 'out']],
					set: { out: '"3 nights"' }
				}
			]
		}
	},
	{
		id: 'airbnb-open-source',
		title: 'Airbnb’s open source legacy',
		summary:
			'Airbnb published much of its frontend tooling. Some of it is still widely used, and some belongs to an earlier generation of the web, so check how a project is maintained before adopting it.',
		points: [
			['JavaScript style guide', 'shared code conventions that many teams start from.'],
			['Enzyme', 'utilities for testing React components.'],
			['Hypernova', 'a service that renders JavaScript views on the server.'],
			['Rendr', 'ran Backbone apps in both the browser and Node.'],
			['react-dates', 'a date picker, later moved to its own GitHub organisation.']
		],
		tip: 'A famous name is not a maintenance plan. Look at recent releases and which React versions are supported.',
		table: {
			head: ['Project', 'What it is for'],
			rows: [
				['JS style guide', 'code conventions'],
				['Enzyme', 'component testing'],
				['Hypernova', 'server rendering'],
				['Rendr', 'isomorphic Backbone'],
				['react-dates', 'date pickers']
			]
		},
		links: [
			['JavaScript style guide', 'https://github.com/airbnb/javascript'],
			['Hypernova', 'https://github.com/airbnb/hypernova'],
			['The future of react-dates', 'https://airbnb.tech/?p=43']
		],
		sketch: {
			kind: 'Server rendering',
			alt: 'A web server asks Hypernova to render a component, gets HTML back and sends it to the browser, which then runs React on it.',
			h: 120,
			nodes: [
				{ id: 'web', label: 'Browser', x: 60, y: 60, w: 100, fill: 'sky' },
				{ id: 'app', label: 'Web server', x: 240, y: 60, w: 120, fill: 'yellow' },
				{ id: 'nova', label: 'Hypernova', x: 420, y: 60, w: 110, fill: 'pink' }
			],
			edges: [
				{ from: 'web', to: 'app' },
				{ from: 'app', to: 'nova' }
			],
			steps: [
				{
					title: 'A page is requested',
					say: 'The browser asks the web server for a page.',
					detail:
						'Airbnb’s main server was written in Ruby on Rails, which cannot run React components by itself. Hypernova was built to fill that gap with a separate service that runs JavaScript.',
					send: [['web', 'app']]
				},
				{
					title: 'Render on the server',
					say: 'The server asks Hypernova to turn components into HTML.',
					detail:
						'The web server sends the component name and its data. Hypernova runs the same React code the browser would run and returns the finished markup, which the server places inside the page.',
					send: [['app', 'nova']],
					light: ['nova']
				},
				{
					title: 'Show, then hydrate',
					say: 'The visitor sees content early, then React takes over.',
					detail:
						'The HTML can be read before the scripts finish loading. Once they do, React attaches event handlers to the existing markup, which is called hydration, and the page becomes interactive.',
					send: [['app', 'web']],
					light: ['web']
				}
			]
		}
	}
];

export const frontend: Topic[] = [...airbnb, ...frontendApps, ...frontendComponents];
