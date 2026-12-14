import { useMemo, useState } from 'react';
import {
  Linking,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  demoFlows,
  demoHazards,
  demoNotifications,
  demoStates,
  resources,
  type AlertLevel,
} from './src/data';

type Tab = 'map' | 'states' | 'boats' | 'agencies' | 'conflicts' | 'resources';

const COLORS: Record<AlertLevel, string> = {
  warning: '#d93025',
  watch: '#f59e0b',
  normal: '#008751',
};

const LABELS: Record<AlertLevel, string> = {
  warning: 'Warning',
  watch: 'Watch',
  normal: 'Normal',
};

const TABS: Array<{ id: Tab; label: string }> = [
  { id: 'map', label: 'Map' },
  { id: 'states', label: 'States' },
  { id: 'boats', label: 'Boats' },
  { id: 'agencies', label: 'Agencies' },
  { id: 'conflicts', label: 'Conflicts' },
  { id: 'resources', label: 'Links' },
];

function Pill({ level }: { level: AlertLevel }) {
  return (
    <View style={[styles.pill, { backgroundColor: COLORS[level] }]}>
      <Text style={styles.pillText}>{LABELS[level]}</Text>
    </View>
  );
}

function SectionTitle({ title, note }: { title: string; note?: string }) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.sectionHeading}>{title}</Text>
      {note ? <Text style={styles.muted}>{note}</Text> : null}
    </View>
  );
}

export default function App() {
  const [tab, setTab] = useState<Tab>('map');
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('All states');

  const state = useMemo(
    () => demoStates.find((item) => item.name === selected),
    [selected],
  );

  const filteredStates = useMemo(
    () => demoStates.filter((item) => item.name.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  const boatItems = demoHazards.filter((item) => item.type === 'Boat' || item.type === 'Flood');
  const conflictItems = demoHazards.filter(
    (item) => item.type === 'Conflict' && (area === 'All states' || item.state === area),
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Nigeria Early Warning System (NEWS)</Text>
        <Text style={styles.headerSubtitle}>Unified National Multi-hazard Early Warning Portal</Text>
        <View style={styles.demoBadge}>
          <Text style={styles.demoBadgeText}>Demo data - not for emergency decisions</Text>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabBar}>
        {TABS.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.tab, tab === item.id && styles.tabActive]}
            onPress={() => setTab(item.id)}
          >
            <Text style={[styles.tabText, tab === item.id && styles.tabTextActive]}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.content}>
        {tab === 'map' && (
          <>
            <SectionTitle title="Hazard map" note="Tap a state to see its current conditions." />
            <View style={styles.stateMap}>
              {demoStates.map((item) => (
                <TouchableOpacity
                  key={item.name}
                  style={[
                    styles.stateChip,
                    { borderColor: COLORS[item.level] },
                    selected === item.name && styles.stateChipSelected,
                  ]}
                  onPress={() => setSelected(item.name)}
                >
                  <View style={[styles.stateDot, { backgroundColor: COLORS[item.level] }]} />
                  <Text style={styles.stateChipText} numberOfLines={1}>{item.name}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {state && (
              <View style={styles.detailCard}>
                <View style={styles.detailTop}>
                  <Text style={styles.detailTitle}>{state.name}</Text>
                  <Pill level={state.level} />
                </View>
                <Text style={styles.detailText}>{state.forecast}</Text>
                <Text style={styles.detailMeta}>Water level: {state.waterLevel}</Text>
                <Text style={styles.detailMeta}>Humidity: {state.humidity}</Text>
                <Text style={styles.detailMeta}>Rainfall: {state.rainfall}</Text>
              </View>
            )}

            <SectionTitle title="Notifications" />
            {demoNotifications.map((notice) => (
              <View style={styles.notice} key={notice}>
                <Text style={styles.noticeText}>!  {notice}</Text>
              </View>
            ))}
          </>
        )}

        {tab === 'states' && (
          <>
            <SectionTitle title="Conditions in every state" />
            <TextInput
              style={styles.search}
              placeholder="Find a state"
              value={query}
              onChangeText={setQuery}
            />
            {filteredStates.map((item) => (
              <TouchableOpacity key={item.name} style={styles.listRow} onPress={() => {
                setSelected(item.name);
                setTab('map');
              }}>
                <View>
                  <Text style={styles.rowTitle}>{item.name}</Text>
                  <Text style={styles.muted}>{item.forecast}</Text>
                </View>
                <Pill level={item.level} />
              </TouchableOpacity>
            ))}
          </>
        )}

        {tab === 'boats' && (
          <>
            <SectionTitle title="Boat hazards and mishaps" note="River-route risks in the current feed." />
            {boatItems.map((item) => (
              <View style={styles.card} key={item.id}>
                <View style={styles.detailTop}>
                  <Text style={styles.rowTitle}>{item.title}</Text>
                  <Pill level={item.level} />
                </View>
                <Text style={styles.muted}>{item.state}</Text>
                <Text style={styles.detailText}>{item.summary}</Text>
              </View>
            ))}
          </>
        )}

        {tab === 'agencies' && (
          <>
            <SectionTitle title="Partner data flow" note="What is sent and received." />
            {demoFlows.map((flow) => (
              <View style={styles.card} key={flow}>
                <Text style={styles.detailText}>{flow}</Text>
              </View>
            ))}
            <View style={styles.legendBox}>
              <Text style={styles.detailText}>Precedence: Warning (red) &gt; Watch (orange) &gt; Normal (green).</Text>
              <Text style={styles.muted}>Source, trigger, timestamp, confidence and review status travel with each input.</Text>
            </View>
          </>
        )}

        {tab === 'conflicts' && (
          <>
            <SectionTitle title="Conflict updates" note="Filter by area of interest." />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabBar}>
              {['All states', ...demoStates.map((item) => item.name)].map((name) => (
                <TouchableOpacity
                  key={name}
                  style={[styles.tab, area === name && styles.tabActive]}
                  onPress={() => setArea(name)}
                >
                  <Text style={[styles.tabText, area === name && styles.tabTextActive]}>{name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            {conflictItems.length === 0 ? (
              <Text style={styles.muted}>No conflict reports for this area in the demo feed.</Text>
            ) : conflictItems.map((item) => (
              <View style={styles.card} key={item.id}>
                <View style={styles.detailTop}>
                  <Text style={styles.rowTitle}>{item.title}</Text>
                  <Pill level={item.level} />
                </View>
                <Text style={styles.muted}>{item.state}</Text>
                <Text style={styles.detailText}>{item.summary}</Text>
              </View>
            ))}
          </>
        )}

        {tab === 'resources' && (
          <>
            <SectionTitle title="Official resources" />
            {resources.map((resource) => (
              <TouchableOpacity
                style={styles.card}
                key={resource.name}
                onPress={() => void Linking.openURL(resource.url)}
              >
                <Text style={styles.rowTitle}>{resource.name}</Text>
                <Text style={styles.link}>Open official site</Text>
              </TouchableOpacity>
            ))}
          </>
        )}

        <Text style={styles.footerNote}>
          Connect a live feed before operational use. This app shows labelled demo data only.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f7f5' },
  header: { backgroundColor: '#073d2a', padding: 16 },
  headerTitle: { color: '#ffffff', fontSize: 16, fontWeight: '800' },
  headerSubtitle: { color: '#bfe3d2', fontSize: 11, marginTop: 2 },
  demoBadge: { alignSelf: 'flex-start', backgroundColor: '#fff3cd', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4, marginTop: 8 },
  demoBadgeText: { color: '#7a4d00', fontSize: 10, fontWeight: '800' },
  tabBar: { backgroundColor: '#0b5137', paddingHorizontal: 8, paddingVertical: 6 },
  tab: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, marginRight: 6 },
  tabActive: { backgroundColor: '#ffffff' },
  tabText: { color: '#d7efe4', fontWeight: '700', fontSize: 13 },
  tabTextActive: { color: '#073d2a' },
  content: { padding: 16, paddingBottom: 40 },
  sectionTitle: { marginBottom: 10 },
  sectionHeading: { fontSize: 20, fontWeight: '800', color: '#10231b' },
  muted: { color: '#5d6d66', fontSize: 13, marginTop: 3 },
  stateMap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  stateChip: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 2, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 7, backgroundColor: '#ffffff', maxWidth: '48%' },
  stateChipSelected: { backgroundColor: '#eaf6f0' },
  stateDot: { width: 9, height: 9, borderRadius: 5 },
  stateChipText: { fontSize: 12, fontWeight: '700', color: '#10231b' },
  detailCard: { marginTop: 16, backgroundColor: '#ffffff', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: '#dbe4df' },
  detailTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  detailTitle: { fontSize: 18, fontWeight: '800', color: '#10231b' },
  detailText: { fontSize: 14, color: '#10231b', marginTop: 8, lineHeight: 20 },
  detailMeta: { fontSize: 12, color: '#5d6d66', marginTop: 5 },
  pill: { borderRadius: 999, paddingHorizontal: 9, paddingVertical: 4 },
  pillText: { color: '#ffffff', fontSize: 10, fontWeight: '800' },
  notice: { backgroundColor: '#fff8e6', borderRadius: 10, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: '#f0d38a' },
  noticeText: { color: '#6f4b00', fontSize: 13, fontWeight: '600' },
  search: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#dbe4df', borderRadius: 10, padding: 12, marginBottom: 12 },
  listRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12, backgroundColor: '#ffffff', borderRadius: 12, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: '#dbe4df' },
  rowTitle: { fontSize: 14, fontWeight: '800', color: '#10231b', flexShrink: 1 },
  card: { backgroundColor: '#ffffff', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#dbe4df' },
  legendBox: { backgroundColor: '#e8f2ed', borderRadius: 14, padding: 14, marginTop: 8 },
  link: { color: '#008751', fontSize: 13, fontWeight: '800', marginTop: 6 },
  footerNote: { fontSize: 11, color: '#5d6d66', textAlign: 'center', marginTop: 24 },
});
