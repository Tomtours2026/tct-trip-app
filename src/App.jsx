import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Bell,
  BookOpen,
  CalendarCheck,
  CalendarDays,
  Camera,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Cloud,
  Clapperboard,
  Clock3,
  Database,
  Download,
  FileText,
  Globe,
  Home,
  ImagePlus,
  Layers3,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  PlayCircle,
  Puzzle,
  Route,
  Search,
  Send,
  Settings,
  Shield,
  Sparkles,
  Upload,
  UserCog,
  Users,
  Wand2,
  BedDouble,
} from 'lucide-react';

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

function Card({ className = '', children }) {
  return <div className={cn('rounded-3xl border border-slate-200 bg-white', className)}>{children}</div>;
}
function CardHeader({ className = '', children }) {
  return <div className={cn('p-5 pb-3', className)}>{children}</div>;
}
function CardContent({ className = '', children }) {
  return <div className={cn('p-5', className)}>{children}</div>;
}
function CardTitle({ className = '', children }) {
  return <h3 className={cn('text-base font-semibold tracking-tight', className)}>{children}</h3>;
}
function CardDescription({ className = '', children }) {
  return <p className={cn('text-sm text-slate-500', className)}>{children}</p>;
}
function Button({ className = '', variant = 'default', size = 'default', children, ...props }) {
  const variants = {
    default: 'bg-slate-900 text-white hover:bg-slate-800',
    secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200',
  };
  const sizes = {
    default: 'h-10 px-4 py-2 text-sm',
    sm: 'h-8 px-3 text-xs',
  };
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-medium transition focus:outline-none focus:ring-2 focus:ring-slate-300 disabled:pointer-events-none disabled:opacity-50',
        variants[variant] ?? variants.default,
        sizes[size] ?? sizes.default,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
function Input({ className = '', ...props }) {
  return <input className={cn('flex h-10 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-slate-300', className)} {...props} />;
}
function Textarea({ className = '', ...props }) {
  return <textarea className={cn('flex min-h-[100px] w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-slate-300', className)} {...props} />;
}
function Badge({ className = '', variant = 'default', children }) {
  const variants = {
    default: 'bg-slate-900 text-white',
    secondary: 'bg-slate-100 text-slate-700',
  };
  return <span className={cn('inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium', variants[variant] ?? variants.default, className)}>{children}</span>;
}
function Progress({ value = 0, className = '' }) {
  return (
    <div className={cn('h-2 w-full overflow-hidden rounded-full bg-slate-200', className)}>
      <div className="h-full rounded-full bg-slate-900 transition-all" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}
function ScrollArea({ className = '', children }) {
  return <div className={cn('overflow-y-auto', className)}>{children}</div>;
}

function Tabs({ defaultValue, className = '', children }) {
  const items = React.Children.toArray(children);
  const [activeValue, setActiveValue] = useState(defaultValue);
  return <div className={className}>{items.map((child, index) => React.isValidElement(child) ? React.cloneElement(child, { activeValue, setActiveValue, key: index }) : child)}</div>;
}
function TabsList({ className = '', children, activeValue, setActiveValue }) {
  return <div className={className}>{React.Children.map(children, (child) => React.isValidElement(child) ? React.cloneElement(child, { activeValue, setActiveValue }) : child)}</div>;
}
function TabsTrigger({ className = '', children, value, activeValue, setActiveValue }) {
  const active = activeValue === value;
  return (
    <button type="button" onClick={() => setActiveValue(value)} className={cn('transition', active ? 'bg-white shadow-sm text-slate-900' : 'text-slate-600', className)}>
      {children}
    </button>
  );
}
function TabsContent({ className = '', children, value, activeValue }) {
  if (value !== activeValue) return null;
  return <div className={className}>{children}</div>;
}

const trips = [
  {
    id: 'trip-001',
    name: 'Alpine Adventure 2025',
    code: 'AA25',
    theme: 'Faith, fellowship, and breathtaking mountain views.',
    dateRange: 'September 8–22, 2025',
    director: "Tom's Christian Tours",
    status: 'Published',
    travelers: 42,
    unreadUpdates: 3,
    cover: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop',
    publishChecklist: [
      { label: 'Itinerary imported', done: true },
      { label: 'Hotels and flights reviewed', done: true },
      { label: 'Devotions uploaded', done: true },
      { label: 'Traveler assignments confirmed', done: false },
    ],
    itinerary: [
      { day: 1, title: 'Depart USA', date: 'Sep 8', location: 'Chicago to Munich', summary: 'Group check-in, overnight international flight, prayer send-off.', meals: ['In-flight'], items: ['Airport meet-up', 'Group prayer', 'Overnight flight'] },
      { day: 2, title: 'Arrive in Germany', date: 'Sep 9', location: 'Munich', summary: 'Arrival, hotel check-in, orientation, welcome dinner.', meals: ['Dinner'], items: ['Airport transfer', 'Hotel check-in', 'Welcome dinner'] },
      { day: 3, title: 'Scenic Touring', date: 'Sep 10', location: 'Bavaria', summary: 'Morning devotion, sightseeing, local market, fellowship time.', meals: ['Breakfast', 'Dinner'], items: ['Devotion', 'Guided touring', 'Free time', 'Evening recap'] },
    ],
    hotels: [
      { name: 'Hotel Edelweiss', city: 'Munich', nights: 2, confirmation: 'HTL-4021' },
      { name: 'Alpine Inn', city: 'Innsbruck', nights: 3, confirmation: 'HTL-5188' },
    ],
    flights: [
      { route: 'ORD to MUC', number: 'LH431', time: '6:15 PM', type: 'Departure' },
      { route: 'ZRH to ORD', number: 'LX008', time: '11:00 AM', type: 'Return' },
    ],
    docs: [
      { title: 'Final Itinerary PDF', type: 'PDF', category: 'Trip Docs' },
      { title: 'Packing Checklist', type: 'DOC', category: 'Trip Docs' },
      { title: 'Daily Devotion Follow-Up', type: 'PDF', category: 'Devotions' },
    ],
    chat: [
      { name: 'Tour Director', role: 'Admin', message: 'Welcome everyone! Final documents are now posted.', time: '9:02 AM' },
      { name: 'Linda M.', role: 'Traveler', message: 'Thank you! Looking forward to the trip.', time: '9:15 AM' },
    ],
    photos: [
      { title: 'Welcome Dinner', by: 'Tour Director' },
      { title: 'Mountain View', by: 'Traveler Group' },
      { title: 'Prayer Circle', by: 'Susan P.' },
    ],
    entertainment: { wordSearch: true, crossword: true, trivia: true, movies: false },
    travelersList: [
      { name: 'Linda Martin', room: '201', status: 'Assigned' },
      { name: 'Susan Parker', room: '201', status: 'Assigned' },
      { name: 'David Cole', room: 'Pending', status: 'Needs review' },
      { name: 'Mark Jensen', room: '315', status: 'Assigned' },
    ],
    imports: [
      { file: 'wetravel-alpine-export.csv', type: 'CSV', status: 'Validated', time: 'Today 9:18 AM' },
      { file: 'rooming-list-sept.pdf', type: 'PDF', status: 'Needs review', time: 'Today 9:26 AM' },
    ],
  },
  {
    id: 'trip-002',
    name: 'Pacific Northwest 2026',
    code: 'PNW26',
    theme: 'Gardens, mountains, and fellowship across the Northwest.',
    dateRange: 'May 11–19, 2026',
    director: "Tom's Christian Tours",
    status: 'Draft',
    travelers: 28,
    unreadUpdates: 1,
    cover: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop',
    publishChecklist: [
      { label: 'Itinerary imported', done: true },
      { label: 'Hotels and flights reviewed', done: false },
      { label: 'Devotions uploaded', done: false },
      { label: 'Traveler assignments confirmed', done: false },
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Seattle', date: 'May 11', location: 'Seattle', summary: 'Arrival day, meet the group, welcome dinner and orientation.', meals: ['Dinner'], items: ['Airport arrival', 'Hotel check-in', 'Welcome dinner'] },
      { day: 2, title: 'Seattle Highlights', date: 'May 12', location: 'Seattle', summary: 'Space Needle, Pike Place, waterfront and fellowship time.', meals: ['Breakfast'], items: ['Morning devotion', 'City touring', 'Market visit'] },
    ],
    hotels: [{ name: 'Harbor Stay', city: 'Seattle', nights: 2, confirmation: 'SEA-8841' }],
    flights: [{ route: 'MSN to SEA', number: 'AS219', time: '8:20 AM', type: 'Departure' }],
    docs: [{ title: 'Draft Tour Booklet', type: 'PDF', category: 'Trip Docs' }],
    chat: [{ name: 'Admin Team', role: 'Admin', message: 'Draft trip opened for internal review.', time: '8:00 AM' }],
    photos: [{ title: 'Seattle Skyline', by: 'Admin Team' }],
    entertainment: { wordSearch: true, crossword: false, trivia: true, movies: false },
    travelersList: [
      { name: 'Internal Test User', room: 'N/A', status: 'Internal' },
      { name: 'Sample Traveler', room: 'Pending', status: 'Needs review' },
    ],
    imports: [{ file: 'pnw-draft-import.xlsx', type: 'Spreadsheet', status: 'Validated', time: 'Yesterday' }],
  },
];

const statCards = [
  { label: 'Published Trips', value: '8', icon: Globe },
  { label: 'Travelers', value: '312', icon: Users },
  { label: 'Unread Messages', value: '14', icon: MessageCircle },
  { label: 'Pending Uploads', value: '5', icon: Upload },
];

function SectionTitle({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-2xl bg-white/70 p-2 shadow-sm ring-1 ring-black/5">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        {subtitle ? <p className="text-sm text-slate-600">{subtitle}</p> : null}
      </div>
    </div>
  );
}

function AppShellHeader({ setMode, publishedAt, selectedTrip }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/80 shadow-xl backdrop-blur"
    >
      <div className="grid gap-6 p-6 lg:grid-cols-[1.1fr_.9fr] lg:p-8">
        <div>
          <Badge className="rounded-xl">Tom's Christian Tours • Deployable Prototype</Badge>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">Publishing workflow, admin tools, and richer traveler experience</h1>
          <p className="mt-4 max-w-2xl text-base text-slate-600 md:text-lg">This version is packaged for deployment with Vite, React, and Tailwind. It includes trip selection, import review, traveler assignment checks, publishing, and a mobile-first customer experience.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button className="rounded-2xl" onClick={() => setMode('customer')}>Customer View</Button>
            <Button variant="secondary" className="rounded-2xl" onClick={() => setMode('admin')}>Admin View</Button>
            <Badge variant="secondary" className="rounded-xl px-3 py-2 text-sm">Selected trip: {selectedTrip.code}</Badge>
            <Badge variant="secondary" className="rounded-xl px-3 py-2 text-sm">Last publish: {publishedAt}</Badge>
          </div>
        </div>
        <Card className="rounded-3xl border-0 bg-slate-950 text-white shadow-xl">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white/10 p-2"><Layers3 className="h-5 w-5" /></div>
              <div>
                <p className="font-medium">Included in this package</p>
                <p className="text-sm text-white/70">Ready for Vercel deployment and future backend work.</p>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {['Trip selector with publish status', 'WeTravel import review queue', 'Traveler assignment validation', 'Admin content manager', 'Pre-publish checklist', 'Richer traveler trip hub', 'Entertainment and media placeholders', 'Backend architecture preview'].map((item) => (
                <div key={item} className="rounded-2xl bg-white/5 p-3 text-sm ring-1 ring-white/10">{item}</div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}

function AdminDashboard({ trips, selectedTripId, setSelectedTripId, onPublish, publishStatus }) {
  const [announcement, setAnnouncement] = useState('');
  const [importStatus] = useState(82);
  const [activeAdminTab, setActiveAdminTab] = useState('overview');
  const trip = trips.find((item) => item.id === selectedTripId) ?? trips[0];
  const checklistDone = trip.publishChecklist.filter((item) => item.done).length;

  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
      <Card className="rounded-3xl border-0 shadow-lg">
        <CardContent className="p-4">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-2xl bg-slate-900 p-2 text-white"><Shield className="h-5 w-5" /></div>
            <div>
              <p className="text-sm font-medium">Admin Console</p>
              <p className="text-xs text-slate-500">Customer publishing center</p>
            </div>
          </div>
          <div className="space-y-2">
            {[[Home, 'overview'], [Route, 'trips'], [Upload, 'imports'], [Users, 'travelers'], [FileText, 'documents'], [MessageCircle, 'announcements'], [Settings, 'settings']].map(([Icon, key]) => (
              <button key={key} onClick={() => setActiveAdminTab(key)} className={cn('flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left text-sm transition', activeAdminTab === key ? 'bg-slate-100 font-medium' : 'hover:bg-slate-50')}>
                <Icon className="h-4 w-4" />
                <span className="capitalize">{key}</span>
              </button>
            ))}
          </div>
          <div className="mt-6 rounded-3xl bg-slate-50 p-3 ring-1 ring-black/5">
            <p className="text-xs uppercase tracking-wide text-slate-500">Selected trip</p>
            <p className="mt-1 font-medium">{trip.name}</p>
            <p className="text-sm text-slate-500">{trip.dateRange}</p>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {statCards.map((card) => (
            <Card key={card.label} className="rounded-3xl border-0 shadow-lg">
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <p className="text-sm text-slate-500">{card.label}</p>
                  <p className="mt-1 text-2xl font-semibold">{card.value}</p>
                </div>
                <div className="rounded-2xl bg-slate-100 p-3"><card.icon className="h-5 w-5" /></div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.15fr_.85fr]">
          <Card className="rounded-3xl border-0 shadow-lg">
            <CardHeader><SectionTitle icon={Route} title="Trip control center" subtitle="Choose a trip, review status, and manage the publish workflow." /></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3 md:grid-cols-2">
                {trips.map((item) => (
                  <button key={item.id} onClick={() => setSelectedTripId(item.id)} className={cn('rounded-3xl p-4 text-left ring-1 transition', item.id === trip.id ? 'bg-slate-900 text-white ring-slate-900' : 'bg-slate-50 ring-black/5 hover:bg-white')}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className={cn('text-sm', item.id === trip.id ? 'text-white/70' : 'text-slate-500')}>{item.dateRange}</p>
                      </div>
                      <Badge className="rounded-xl" variant={item.status === 'Published' ? 'default' : 'secondary'}>{item.status}</Badge>
                    </div>
                    <div className={cn('mt-3 flex items-center gap-4 text-sm', item.id === trip.id ? 'text-white/85' : 'text-slate-600')}>
                      <span>{item.travelers} travelers</span>
                      <span>{item.unreadUpdates} unread</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="rounded-3xl bg-white p-4 ring-1 ring-black/5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium">Pre-publish checklist</p>
                    <p className="text-sm text-slate-500">Complete the required steps before sending updates to customers.</p>
                  </div>
                  <Badge variant="secondary" className="rounded-xl">{checklistDone}/{trip.publishChecklist.length} complete</Badge>
                </div>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {trip.publishChecklist.map((item) => (
                    <div key={item.label} className="flex items-center gap-2 rounded-2xl bg-slate-50 p-3 text-sm ring-1 ring-black/5">
                      {item.done ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 shadow-lg">
            <CardHeader><SectionTitle icon={ClipboardCheck} title="Publish panel" subtitle="Send approved content to assigned travelers." /></CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-3xl bg-slate-50 p-4 ring-1 ring-black/5">
                <p className="text-sm font-medium">Current trip</p>
                <p className="mt-1 text-lg font-semibold">{trip.name}</p>
                <p className="text-sm text-slate-500">{trip.status} • {trip.travelers} assigned travelers</p>
              </div>
              <div className="space-y-2 text-sm text-slate-600">
                <p>• Publish itinerary updates</p>
                <p>• Push documents and devotion follow-ups</p>
                <p>• Open traveler chat and photo folder</p>
                <p>• Enable entertainment pack for this trip</p>
              </div>
              <div className="rounded-3xl border border-dashed border-slate-300 p-4">
                <p className="text-sm font-medium">Publish status</p>
                <p className="mt-1 text-sm text-slate-500">{publishStatus}</p>
              </div>
              <Button className="w-full rounded-2xl gap-2" onClick={() => onPublish(trip.id)}><Send className="h-4 w-4" />Publish to Travelers</Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_.9fr]">
          <Card className="rounded-3xl border-0 shadow-lg">
            <CardHeader><SectionTitle icon={Upload} title="WeTravel import review" subtitle="Clear import queue and validation flow." /></CardHeader>
            <CardContent className="space-y-5">
              <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-medium">Upload WeTravel export or supporting file</p>
                    <p className="text-sm text-slate-500">Prepare itinerary dates, hotels, flights, traveler data, rooming notes, and leader content for publish.</p>
                  </div>
                  <Button className="rounded-2xl gap-2"><Upload className="h-4 w-4" />Upload Import</Button>
                </div>
                <div className="mt-5 space-y-2">
                  <div className="flex items-center justify-between text-sm"><span>Validation progress</span><span className="text-slate-500">{importStatus}% complete</span></div>
                  <Progress value={importStatus} />
                </div>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {['Trip title and departure dates recognized', 'Flights and hotel blocks matched', 'Traveler assignments imported', '2 room notes require manual review'].map((item, i) => (
                    <div key={item} className="flex items-center gap-2 rounded-2xl bg-white p-3 text-sm shadow-sm ring-1 ring-black/5">
                      {i === 3 ? <AlertCircle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-3xl bg-white p-4 ring-1 ring-black/5">
                  <p className="text-sm font-medium">Recent imports</p>
                  <div className="mt-3 space-y-3">
                    {trip.imports.map((item) => (
                      <div key={item.file} className="rounded-2xl bg-slate-50 p-3 text-sm ring-1 ring-black/5">
                        <div className="flex items-center justify-between gap-3">
                          <p className="font-medium">{item.file}</p>
                          <Badge variant={item.status === 'Validated' ? 'default' : 'secondary'} className="rounded-xl">{item.status}</Badge>
                        </div>
                        <p className="text-slate-500">{item.type} • {item.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-3xl bg-white p-4 ring-1 ring-black/5">
                  <p className="text-sm font-medium">Publishing workflow</p>
                  <div className="mt-3 space-y-3 text-sm text-slate-600">
                    <p>1. Import WeTravel export</p>
                    <p>2. Review parsed data and traveler assignments</p>
                    <p>3. Attach documents, devotion follow-ups, and media</p>
                    <p>4. Publish to selected travelers</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 shadow-lg">
            <CardHeader><SectionTitle icon={Bell} title="Announcements" subtitle="Draft a message to all travelers on this trip." /></CardHeader>
            <CardContent className="space-y-4">
              <Input placeholder="Announcement title" className="rounded-2xl" />
              <Textarea value={announcement} onChange={(e) => setAnnouncement(e.target.value)} placeholder="Example: Please meet in the hotel lobby at 8:15 AM for coach departure." className="min-h-[130px] rounded-2xl" />
              <div className="flex flex-wrap gap-3">
                <Button className="rounded-2xl gap-2"><Send className="h-4 w-4" />Send to Trip</Button>
                <Button variant="secondary" className="rounded-2xl">Schedule for Publish</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          <Card className="rounded-3xl border-0 shadow-lg xl:col-span-2">
            <CardHeader><SectionTitle icon={UserCog} title="Traveler assignment review" subtitle="Confirm rooming and traveler access before publishing." /></CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2">
              {trip.travelersList.map((traveler) => (
                <div key={traveler.name} className="rounded-3xl bg-slate-50 p-4 ring-1 ring-black/5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{traveler.name}</p>
                      <p className="text-sm text-slate-500">Room: {traveler.room}</p>
                    </div>
                    <Badge className="rounded-xl" variant={traveler.status === 'Assigned' ? 'default' : 'secondary'}>{traveler.status}</Badge>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" variant="secondary" className="rounded-xl">Review</Button>
                    <Button size="sm" variant="secondary" className="rounded-xl">Assign</Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 shadow-lg">
            <CardHeader><SectionTitle icon={Sparkles} title="Entertainment tools" subtitle="Optional per-trip content packs." /></CardHeader>
            <CardContent className="space-y-3">
              {[[Puzzle, 'Word search', 'Ready'], [Puzzle, 'Crossword', 'Ready'], [Sparkles, 'Trip trivia', 'Ready'], [Clapperboard, 'Movie library', 'Future phase']].map(([Icon, label, state]) => (
                <div key={label} className="flex items-center justify-between rounded-2xl bg-slate-50 p-3 ring-1 ring-black/5">
                  <div className="flex items-center gap-3 text-sm"><Icon className="h-4 w-4" />{label}</div>
                  <Badge variant={state === 'Ready' ? 'default' : 'secondary'} className="rounded-xl">{state}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 xl:grid-cols-4">
          {[
            { icon: FileText, title: 'Trip docs', desc: 'Itinerary PDFs, packing lists, rooming notes.' },
            { icon: BookOpen, title: 'Devotion follow-ups', desc: 'Daily reflections and leader notes.' },
            { icon: Camera, title: 'Shared photos', desc: 'Trip-wide photo folder for travelers and leaders.' },
            { icon: PlayCircle, title: 'Media', desc: 'Placeholder for future movies or audio content.' },
          ].map((item) => (
            <Card key={item.title} className="rounded-3xl border-0 shadow-lg">
              <CardContent className="p-5">
                <item.icon className="mb-3 h-5 w-5" />
                <p className="font-medium">{item.title}</p>
                <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
                <Button variant="secondary" className="mt-4 w-full rounded-2xl">Manage</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function TravelerApp({ trip }) {
  const [message, setMessage] = useState('');
  const tabs = [
    { key: 'home', label: 'Home', icon: Home },
    { key: 'itinerary', label: 'Itinerary', icon: CalendarDays },
    { key: 'docs', label: 'Docs', icon: FileText },
    { key: 'chat', label: 'Chat', icon: MessageCircle },
    { key: 'more', label: 'More', icon: Sparkles },
  ];

  return (
    <div className="mx-auto max-w-md rounded-[2rem] border border-slate-200 bg-white shadow-2xl">
      <div className="relative overflow-hidden rounded-t-[2rem]">
        <img src={trip.cover} alt={trip.name} className="h-52 w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
          <Badge className="rounded-xl bg-white/90 text-slate-900">{trip.code}</Badge>
          <div className="rounded-xl bg-white/90 px-3 py-1 text-xs font-medium text-slate-900">{trip.status}</div>
        </div>
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h2 className="text-2xl font-semibold">{trip.name}</h2>
          <p className="text-sm text-white/85">{trip.dateRange}</p>
        </div>
      </div>

      <Tabs defaultValue="home" className="w-full">
        <TabsContent value="home" className="m-0 space-y-4 p-4">
          <Card className="rounded-3xl border-0 bg-slate-50 shadow-none ring-1 ring-black/5">
            <CardContent className="p-4">
              <p className="text-sm text-slate-500">Upcoming trip</p>
              <p className="mt-1 text-lg font-semibold">{trip.theme}</p>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-white p-3 ring-1 ring-black/5"><CalendarDays className="mb-2 h-4 w-4" />{trip.itinerary.length} itinerary days loaded</div>
                <div className="rounded-2xl bg-white p-3 ring-1 ring-black/5"><Bell className="mb-2 h-4 w-4" />{trip.unreadUpdates} unread updates</div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            {[[BedDouble, 'Hotels'], [Plane, 'Flights'], [Camera, 'Photos'], [BookOpen, 'Devotions']].map(([Icon, label]) => (
              <Card key={label} className="rounded-3xl border-0 shadow-sm"><CardContent className="p-4"><Icon className="mb-2 h-5 w-5" /><p className="font-medium">{label}</p><p className="text-xs text-slate-500">Trip-specific details</p></CardContent></Card>
            ))}
          </div>

          <Card className="rounded-3xl border-0 shadow-sm">
            <CardHeader className="pb-2"><CardTitle className="text-base">Latest announcement</CardTitle></CardHeader>
            <CardContent><p className="text-sm text-slate-700">Welcome to the trip app. Your final documents are posted, the shared photo folder is open, and the entertainment tab is ready for your trip.</p></CardContent>
          </Card>

          <Card className="rounded-3xl border-0 shadow-sm">
            <CardContent className="grid grid-cols-2 gap-3 p-4 text-sm">
              <div className="rounded-2xl bg-slate-50 p-3 ring-1 ring-black/5"><Clock3 className="mb-2 h-4 w-4" />Next event: hotel departure at 8:15 AM</div>
              <div className="rounded-2xl bg-slate-50 p-3 ring-1 ring-black/5"><CalendarCheck className="mb-2 h-4 w-4" />Daily devotion uploaded</div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="itinerary" className="m-0 p-4">
          <ScrollArea className="h-[470px] pr-3">
            <div className="space-y-3">
              {trip.itinerary.map((day) => (
                <Card key={day.day} className="rounded-3xl border-0 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs uppercase tracking-wide text-slate-500">Day {day.day} • {day.date}</p>
                        <p className="text-lg font-semibold">{day.title}</p>
                        <div className="mt-1 flex items-center gap-2 text-sm text-slate-600"><MapPin className="h-4 w-4" />{day.location}</div>
                      </div>
                      <Badge className="rounded-xl">{day.meals.join(', ')}</Badge>
                    </div>
                    <p className="mt-3 text-sm text-slate-700">{day.summary}</p>
                    <div className="mt-3 space-y-2">
                      {day.items.map((item) => <div key={item} className="rounded-2xl bg-slate-50 px-3 py-2 text-sm">{item}</div>)}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="docs" className="m-0 space-y-4 p-4">
          <Card className="rounded-3xl border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Documents & devotion follow-ups</CardTitle>
              <CardDescription>Final trip materials, devotion follow-ups, and downloads.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {trip.docs.map((doc) => (
                <div key={doc.title} className="flex items-center justify-between rounded-2xl bg-slate-50 p-3 ring-1 ring-black/5">
                  <div><p className="text-sm font-medium">{doc.title}</p><p className="text-xs text-slate-500">{doc.category} • {doc.type}</p></div>
                  <Button size="sm" variant="secondary" className="gap-2 rounded-xl"><Download className="h-4 w-4" />Open</Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="chat" className="m-0 p-4">
          <Card className="rounded-3xl border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Trip chat</CardTitle>
              <CardDescription>Shared with travelers and tour leaders on this trip.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ScrollArea className="h-[320px] pr-3">
                <div className="space-y-3">
                  {trip.chat.map((entry, idx) => (
                    <div key={idx} className="rounded-2xl bg-slate-50 p-3 ring-1 ring-black/5">
                      <div className="flex items-center justify-between gap-3"><p className="text-sm font-medium">{entry.name}</p><Badge variant="secondary" className="rounded-xl">{entry.time}</Badge></div>
                      <p className="text-xs text-slate-500">{entry.role}</p>
                      <p className="mt-2 text-sm text-slate-700">{entry.message}</p>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="flex gap-2"><Input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write a message..." className="rounded-2xl" /><Button className="rounded-2xl">Send</Button></div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="more" className="m-0 space-y-4 p-4">
          <Card className="rounded-3xl border-0 shadow-sm">
            <CardHeader><CardTitle className="text-base">Trip details & entertainment</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium">Hotels</p>
                <div className="mt-2 space-y-2">{trip.hotels.map((hotel) => <div key={hotel.confirmation} className="rounded-2xl bg-slate-50 p-3 text-sm ring-1 ring-black/5"><p className="font-medium">{hotel.name}</p><p className="text-slate-500">{hotel.city} • {hotel.nights} nights</p></div>)}</div>
              </div>
              <div>
                <p className="text-sm font-medium">Flights</p>
                <div className="mt-2 space-y-2">{trip.flights.map((flight) => <div key={flight.number} className="rounded-2xl bg-slate-50 p-3 text-sm ring-1 ring-black/5"><p className="font-medium">{flight.route}</p><p className="text-slate-500">{flight.number} • {flight.time} • {flight.type}</p></div>)}</div>
              </div>
              <div>
                <p className="text-sm font-medium">Shared photo folder</p>
                <div className="mt-2 grid grid-cols-2 gap-2">{trip.photos.map((photo) => <div key={photo.title} className="rounded-2xl bg-slate-50 p-3 text-sm ring-1 ring-black/5"><p className="font-medium">{photo.title}</p><p className="text-xs text-slate-500">by {photo.by}</p></div>)}</div>
                <Button variant="secondary" className="mt-3 w-full gap-2 rounded-2xl"><ImagePlus className="h-4 w-4" />Upload Photo</Button>
              </div>
              <div>
                <p className="text-sm font-medium">Entertainment</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {[[Puzzle, 'Word Search', trip.entertainment.wordSearch], [Puzzle, 'Crossword', trip.entertainment.crossword], [Sparkles, 'Trivia', trip.entertainment.trivia], [Clapperboard, 'Movies', trip.entertainment.movies]].map(([Icon, label, active]) => (
                    <div key={label} className="rounded-2xl bg-slate-50 p-3 ring-1 ring-black/5">
                      <div className="flex items-center gap-2 text-sm font-medium"><Icon className="h-4 w-4" />{label}</div>
                      <p className="mt-1 text-xs text-slate-500">{active ? 'Enabled for this trip' : 'Planned for future release'}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <div className="border-t border-slate-200 px-2 py-2">
          <TabsList className="grid h-auto grid-cols-5 rounded-2xl bg-slate-100 p-1">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.key} value={tab.key} className="flex flex-col gap-1 rounded-xl py-2">
                <tab.icon className="h-4 w-4" />
                <span className="text-[11px]">{tab.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </Tabs>
    </div>
  );
}

function ArchitecturePanel() {
  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border-0 shadow-lg">
        <CardHeader><SectionTitle icon={Database} title="Recommended backend structure" subtitle="What to build next behind this prototype." /></CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-600">
          <div className="rounded-2xl bg-slate-50 p-3 ring-1 ring-black/5"><p className="font-medium text-slate-900">Core tables / collections</p><p className="mt-1">Trips, itineraries, travelers, trip assignments, documents, chat messages, media folders, entertainment packs.</p></div>
          <div className="rounded-2xl bg-slate-50 p-3 ring-1 ring-black/5"><p className="font-medium text-slate-900">File storage</p><p className="mt-1">Cloud storage for itinerary PDFs, devotion follow-ups, shared traveler photos, and future video content.</p></div>
          <div className="rounded-2xl bg-slate-50 p-3 ring-1 ring-black/5"><p className="font-medium text-slate-900">Authentication</p><p className="mt-1">Admin accounts, tour-leader accounts, and traveler logins with trip-specific access rules.</p></div>
        </CardContent>
      </Card>
      <Card className="rounded-3xl border-0 shadow-lg">
        <CardHeader><SectionTitle icon={Cloud} title="PWA / delivery model" subtitle="How customers would use the app on mobile." /></CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-600"><p>This prototype is designed to become a hosted mobile-first web app.</p><p>Travelers open a URL, sign in, and can add the app to their home screen like a PWA.</p><p>Later, the same experience can be wrapped for the App Store and Google Play.</p></CardContent>
      </Card>
      <Card className="rounded-3xl border-0 shadow-lg">
        <CardHeader><SectionTitle icon={Wand2} title="Best next implementation pass" subtitle="Highest-value development order." /></CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-600"><p>1. Real trip data model and admin CRUD</p><p>2. WeTravel CSV/API import parser</p><p>3. Traveler login and assignment rules</p><p>4. Document and photo uploads</p><p>5. Real-time chat and announcements</p><p>6. Offline caching and push notifications</p></CardContent>
      </Card>
    </div>
  );
}

function LoginPreview() {
  return (
    <Card className="rounded-3xl border-0 shadow-lg">
      <CardHeader><SectionTitle icon={Lock} title="Login preview" subtitle="Simple split between traveler and admin access." /></CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-3xl bg-slate-50 p-4 ring-1 ring-black/5">
          <p className="text-sm font-medium">Traveler sign-in</p>
          <div className="mt-3 space-y-3"><Input placeholder="Email address" className="rounded-2xl" /><Input placeholder="Trip code or password" className="rounded-2xl" /><Button className="w-full rounded-2xl">Access My Trip</Button></div>
        </div>
        <div className="rounded-3xl bg-slate-50 p-4 ring-1 ring-black/5">
          <p className="text-sm font-medium">Admin quick access</p>
          <div className="mt-3 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-3 ring-1 ring-black/5"><Mail className="mb-2 h-4 w-4" />Admin email login</div>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-black/5"><Phone className="mb-2 h-4 w-4" />Optional text verification</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function App() {
  const [mode, setMode] = useState('customer');
  const [selectedTripId, setSelectedTripId] = useState(trips[0].id);
  const [publishedAt, setPublishedAt] = useState('Today, 10:42 AM');
  const [publishStatus, setPublishStatus] = useState('Ready to publish approved content.');
  const selectedTrip = useMemo(() => trips.find((item) => item.id === selectedTripId) ?? trips[0], [selectedTripId]);

  const handlePublish = (tripId) => {
    const activeTrip = trips.find((item) => item.id === tripId) ?? trips[0];
    setPublishedAt('Just now');
    setPublishStatus(`${activeTrip.name} published to assigned travelers.`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-slate-200 p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <AppShellHeader setMode={setMode} publishedAt={publishedAt} selectedTrip={selectedTrip} />
        {mode === 'admin' ? (
          <AdminDashboard trips={trips} selectedTripId={selectedTripId} setSelectedTripId={setSelectedTripId} onPublish={handlePublish} publishStatus={publishStatus} />
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
            <div className="flex justify-center lg:justify-start"><TravelerApp trip={selectedTrip} /></div>
            <div className="space-y-6">
              <LoginPreview />
              <ArchitecturePanel />
              <Card className="rounded-3xl border-0 shadow-lg">
                <CardHeader><SectionTitle icon={ChevronRight} title="Phase 3 ideas" subtitle="Strong candidates after backend work begins." /></CardHeader>
                <CardContent className="space-y-3 text-sm text-slate-600">
                  <p>• Real WeTravel API connection instead of upload simulation</p>
                  <p>• Moderated traveler chat with reactions and photo comments</p>
                  <p>• Interactive entertainment builder per trip</p>
                  <p>• Hotel maps, coach seating, and emergency contact center</p>
                  <p>• Streaming media or licensed movie delivery workflow</p>
                  <p>• Native packaging for App Store and Google Play</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
