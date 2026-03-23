import React, { useMemo } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type ChatRow = {
  id: string;
  name: string;
  subtitleLeft?: { text: string; tone: 'accent' | 'muted' };
  subtitleRight?: { text: string; tone: 'accent' | 'muted' };
  time: string;
  unreadCount?: number;
  showDoubleCheck?: boolean;
  avatarBg: string;
  avatarText: string;
};

const ORANGE = '#F36B1C';
const LIGHT_CARD = '#FDE8E2';
const LIGHT_CARD_2 = '#F8DCD6';
const TEXT_DARK = '#1E1E1E';
const TEXT_MUTED = '#8C8C8C';
const DIVIDER = '#ECECEC';

function TabPill() {
  return (
    <View style={styles.tabsOuter}>
      <View style={styles.tabsInner}>
        <View style={styles.tabActive}>
          <Text style={styles.tabActiveText}>Chat</Text>
        </View>
        <View style={styles.tabInactive}>
          <Text style={styles.tabInactiveText}>Status</Text>
        </View>
        <View style={styles.tabInactive}>
          <Text style={styles.tabInactiveText}>Calls</Text>
        </View>
      </View>
    </View>
  );
}

function Avatar({ bg, text }: { bg: string; text: string }) {
  return (
    <View style={[styles.avatar, { backgroundColor: bg }]}>
      <Text style={styles.avatarText}>{text}</Text>
    </View>
  );
}

function RightMeta({
  time,
  unreadCount,
  showDoubleCheck,
}: {
  time: string;
  unreadCount?: number;
  showDoubleCheck?: boolean;
}) {
  return (
    <View style={styles.rightMeta}>
      <Text style={styles.timeText}>{time}</Text>
      {typeof unreadCount === 'number' ? (
        <View style={styles.unreadBadge}>
          <Text style={styles.unreadText}>{unreadCount}</Text>
        </View>
      ) : null}
      {showDoubleCheck ? (
        <Ionicons name="checkmark-done" size={16} color={ORANGE} style={styles.doubleCheck} />
      ) : null}
    </View>
  );
}

function ChatItem({ item }: { item: ChatRow }) {
  return (
    <View style={styles.row}>
      <Avatar bg={item.avatarBg} text={item.avatarText} />
      <View style={styles.rowCenter}>
        <Text style={styles.nameText}>{item.name}</Text>
        <View style={styles.subtitleLine}>
          {item.subtitleLeft ? (
            <Text
              style={[
                styles.subtitleText,
                item.subtitleLeft.tone === 'accent' ? styles.subtitleAccent : styles.subtitleMuted,
              ]}>
              {item.subtitleLeft.text}
            </Text>
          ) : null}
          {item.subtitleRight ? (
            <Text
              numberOfLines={1}
              style={[
                styles.subtitleText,
                item.subtitleRight.tone === 'accent' ? styles.subtitleAccent : styles.subtitleMuted,
              ]}>
              {item.subtitleRight.text}
            </Text>
          ) : null}
        </View>
      </View>
      <RightMeta time={item.time} unreadCount={item.unreadCount} showDoubleCheck={item.showDoubleCheck} />
    </View>
  );
}

export default function HomeScreen() {
  const data = useMemo<ChatRow[]>(
    () => [
      {
        id: '1',
        name: 'Faza Dzikrulloh',
        subtitleLeft: { text: 'Typing...', tone: 'accent' },
        time: '14.30',
        avatarBg: '#DDEBFF',
        avatarText: 'alt',
      },
      {
        id: '2',
        name: 'Hatypo Studio',
        subtitleLeft: { text: 'Faza', tone: 'accent' },
        subtitleRight: { text: ' Can you help me to do with new project...', tone: 'muted' },
        time: '14.30',
        unreadCount: 2,
        avatarBg: '#1B6CFF',
        avatarText: 'alt',
      },
      {
        id: '3',
        name: 'Zhofran A',
        subtitleLeft: { text: 'I think we should upgrade the social media...', tone: 'muted' },
        time: '14.00',
        unreadCount: 2,
        avatarBg: '#D9D3FF',
        avatarText: 'alt',
      },
      {
        id: '4',
        name: 'Vito Arvy',
        subtitleLeft: { text: "Okay adhit, I'll tell faza about it", tone: 'muted' },
        time: '13.40',
        avatarBg: '#FFD3D3',
        avatarText: 'alt',
      },
      {
        id: '5',
        name: 'Raul',
        subtitleLeft: { text: 'Thanks Raul!', tone: 'muted' },
        time: 'Yesterday',
        showDoubleCheck: true,
        avatarBg: '#F1E5D4',
        avatarText: 'alt',
      },
      {
        id: '6',
        name: 'Farhan Bagas',
        subtitleLeft: { text: "Great work farhan! I'll tell faza about logo...", tone: 'muted' },
        time: '29/08/22',
        showDoubleCheck: true,
        avatarBg: '#D9D9D9',
        avatarText: 'alt',
      },
      {
        id: '7',
        name: 'Abdull',
        subtitleLeft: { text: 'Perfecto! I will check it later', tone: 'muted' },
        time: '28/08/22',
        showDoubleCheck: true,
        avatarBg: '#CFF0D6',
        avatarText: 'alt',
      },
      {
        id: '8',
        name: 'Ibe hatypo',
        subtitleLeft: { text: 'nicely done bro!', tone: 'muted' },
        time: '',
        avatarBg: '#FFE0B8',
        avatarText: 'alt',
      },
    ],
    []
  );

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.brand}>HALODEK</Text>
        <View style={styles.headerIcons}>
          <Ionicons name="search-outline" size={22} color={TEXT_DARK} />
          <Ionicons name="ellipsis-vertical" size={18} color={TEXT_DARK} />
        </View>
      </View>

      <TabPill />

      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => <ChatItem item={item} />}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.fabWrap} pointerEvents="none">
        <View style={styles.fab}>
          <Ionicons name="add" size={28} color="#FFFFFF" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    color: ORANGE,
    fontSize: 28,
    letterSpacing: 0.8,
    fontWeight: '800',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },

  tabsOuter: {
    paddingHorizontal: 18,
    paddingTop: 6,
    paddingBottom: 6,
  },
  tabsInner: {
    backgroundColor: LIGHT_CARD,
    borderRadius: 16,
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  tabActive: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: ORANGE,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.16,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  tabActiveText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  tabInactive: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabInactiveText: {
    color: ORANGE,
    fontWeight: '700',
  },

  listContent: {
    paddingTop: 8,
    paddingBottom: 120,
  },
  separator: {
    height: 1,
    backgroundColor: DIVIDER,
    marginLeft: 98,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingVertical: 16,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 18,
  },
  avatarText: {
    fontSize: 24,
    color: TEXT_DARK,
    fontWeight: '700',
  },
  rowCenter: {
    flex: 1,
    minWidth: 0,
  },
  nameText: {
    color: TEXT_DARK,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  subtitleLine: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 0,
  },
  subtitleText: {
    fontSize: 13,
  },
  subtitleAccent: {
    color: ORANGE,
    fontWeight: '600',
  },
  subtitleMuted: {
    color: TEXT_MUTED,
    fontWeight: '500',
  },
  rightMeta: {
    width: 74,
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    gap: 8,
    paddingLeft: 10,
  },
  timeText: {
    fontSize: 12,
    color: TEXT_MUTED,
    fontWeight: '600',
  },
  unreadBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: ORANGE,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  unreadText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  doubleCheck: {
    marginTop: 2,
  },

  fabWrap: {
    position: 'absolute',
    right: 22,
    bottom: 26,
  },
  fab: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: ORANGE,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.22,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
});
