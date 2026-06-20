import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const INITIAL_COUNT = 100;


const ScanlineOverlay: React.FC = () => (
  <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
    {Array.from({ length: 60 }).map((_, i) => (
      <View
        key={i}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: i * 12,
          height: 1,
          backgroundColor: 'rgba(0,0,0,0.18)',
        }}
      />
    ))}
  </View>
);


const VaporGrid: React.FC = () => {
  const scrollY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(scrollY, {
        toValue: 40,
        duration: 1400,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const COLS = 7;
  const ROWS = 10;

  return (
    <View
      style={StyleSheet.absoluteFillObject}
      pointerEvents="none"
      overflow="hidden"
    >
      {/* Horizontal lines */}
      <Animated.View style={{ transform: [{ translateY: scrollY }] }}>
        {Array.from({ length: ROWS }).map((_, i) => (
          <View
            key={`h${i}`}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: i * 40 - 80,
              height: 1,
              backgroundColor: '#1a7fff',
              opacity: 0.08 + i * 0.025,
            }}
          />
        ))}
      </Animated.View>

      {/* Vertical lines */}
      {Array.from({ length: COLS }).map((_, i) => (
        <View
          key={`v${i}`}
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${(i / (COLS - 1)) * 100}%`,
            width: 1,
            backgroundColor: '#00ccff',
            opacity: 0.06,
          }}
        />
      ))}

      {/* Bottom horizon fade */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 120,
          background: 'transparent',
       

        }}
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <View
            key={i}
            style={{
              height: 15,
              backgroundColor: '#00080f',
              opacity: (i / 8) * 0.9,
            }}
          />
        ))}
      </View>
    </View>
  );
};


const SegmentDisplay: React.FC<{ value: number; color: string; glowColor: string }> = ({
  value,
  color,
  glowColor,
}) => {
  const digits = value.toString().padStart(6, '0').split('');
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
      {digits.map((d, i) => (
        <Text
          key={i}
          style={{
            fontFamily: 'monospace',
            fontSize: 42,
            fontWeight: '900',
            color,
            letterSpacing: 2,
            textShadowColor: glowColor,
            textShadowOffset: { width: 0, height: 0 },
            textShadowRadius: 12,
          }}
        >
          {d}
        </Text>
      ))}
    </View>
  );
};


const App: React.FC = () => {
  const [count, setCount] = useState<number>(INITIAL_COUNT);
  const [theme, setTheme] = useState<'game' | 'vaporwave'>('game');
  const [combo, setCombo] = useState(0);
  const [lastAction, setLastAction] = useState<'add' | 'minus' | null>(null);

  const scoreScale = useRef(new Animated.Value(1)).current;
  const flickerOpacity = useRef(new Animated.Value(1)).current;
  const themeTransition = useRef(new Animated.Value(0)).current;
  const comboScale = useRef(new Animated.Value(0)).current;

  const isVapor = theme === 'vaporwave';


  useEffect(() => {
    if (!isVapor) {
      const flicker = () => {
        Animated.sequence([
          Animated.timing(flickerOpacity, { toValue: 0.85, duration: 60, useNativeDriver: true }),
          Animated.timing(flickerOpacity, { toValue: 1, duration: 40, useNativeDriver: true }),
          Animated.delay(Math.random() * 4000 + 2000),
        ]).start(flicker);
      };
      const timer = setTimeout(flicker, 1500);
      return () => clearTimeout(timer);
    }
  }, [isVapor]);

  const punchScore = () => {
    Animated.sequence([
      Animated.timing(scoreScale, { toValue: 1.1, duration: 80, useNativeDriver: true }),
      Animated.spring(scoreScale, { toValue: 1, useNativeDriver: true, friction: 4 }),
    ]).start();
  };

  const showCombo = (action: 'add' | 'minus') => {
    if (action === lastAction) {
      setCombo((c) => c + 1);
      Animated.sequence([
        Animated.spring(comboScale, { toValue: 1, useNativeDriver: true, friction: 5 }),
        Animated.delay(700),
        Animated.timing(comboScale, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start();
    } else {
      setCombo(1);
      comboScale.setValue(0);
    }
    setLastAction(action);
  };

  const addCount = () => {
    setCount((c) => c + 1);
    punchScore();
    showCombo('add');
  };

  const minusCount = () => {
    setCount((c) => c - 1);
    punchScore();
    showCombo('minus');
  };

  const resetCount = () => {
    setCount(INITIAL_COUNT);
    setCombo(0);
    setLastAction(null);
    Animated.sequence([
      Animated.timing(scoreScale, { toValue: 0.9, duration: 100, useNativeDriver: true }),
      Animated.spring(scoreScale, { toValue: 1, useNativeDriver: true }),
    ]).start();
  };

  const switchTheme = () => {
    setTheme((t) => (t === 'game' ? 'vaporwave' : 'game'));
  };

  const delta = count - INITIAL_COUNT;


  if (!isVapor) {
    return (
      <SafeAreaView style={gameStyles.root}>
        <StatusBar barStyle="light-content" backgroundColor="#00080f" />
        <ScanlineOverlay />

        {/* Header */}
        <View style={gameStyles.header}>
          <View style={gameStyles.coinSlot}>
            <View style={gameStyles.coinSlotHole} />
            <Text style={gameStyles.coinText}>INSERT COIN</Text>
          </View>

          <View style={gameStyles.headerCenter}>
            <Text style={gameStyles.arcadeTitle}>REYNON</Text>
            <View style={gameStyles.titleUnderline} />
          </View>

          <TouchableOpacity style={gameStyles.modeBtn} onPress={switchTheme} activeOpacity={0.8}>
            <Text style={gameStyles.modeBtnText}>◈ VAPOR</Text>
          </TouchableOpacity>
        </View>

        {/* Score Cabinet */}
        <View style={gameStyles.cabinet}>
          <View style={gameStyles.cabinetScreen}>
            <View style={gameStyles.screenBezel}>
              <Text style={gameStyles.screenLabel}>── SCORE ──</Text>
              <Animated.View style={{ transform: [{ scale: scoreScale }], opacity: flickerOpacity }}>
                <SegmentDisplay value={count} color="#00aaff" glowColor="#00aaff80" />
              </Animated.View>
              <View style={gameStyles.screenFooter}>
                <Text style={gameStyles.hiscoreLabel}>HI  {Math.max(count, INITIAL_COUNT).toString().padStart(6, '0')}</Text>
                <Text style={gameStyles.hiscoreLabel}>{count.toString().padStart(6, '0')}</Text>
              </View>
            </View>
          </View>

          {/* Cabinet side detail */}
          <View style={gameStyles.cabinetStripe} />
        </View>

        {/* Combo burst */}
        <Animated.View style={[gameStyles.comboBurst, { transform: [{ scale: comboScale }] }]}>
          <Text style={gameStyles.comboText}>×{combo} COMBO</Text>
        </Animated.View>

        {/* Controls area */}
        <View style={gameStyles.controlPanel}>
          <View style={gameStyles.controlRow}>
            {/* D-pad style minus */}
            <TouchableOpacity style={gameStyles.arcadeBtn} onPress={minusCount} activeOpacity={0.7}>
              <View style={gameStyles.arcadeBtnShadow} />
              <View style={gameStyles.arcadeBtnFace}>
                <Text style={gameStyles.arcadeBtnIcon}>◀</Text>
              </View>
            </TouchableOpacity>

            {/* Big action button */}
            <TouchableOpacity style={gameStyles.bigBtn} onPress={addCount} activeOpacity={0.7}>
              <View style={[gameStyles.arcadeBtnShadow, { backgroundColor: '#001a3a', top: 6 }]} />
              <View style={gameStyles.bigBtnFace}>
                <Text style={gameStyles.bigBtnIcon}>+1</Text>
              </View>
            </TouchableOpacity>

            {/* Reset */}
            <TouchableOpacity style={gameStyles.arcadeBtn} onPress={resetCount} activeOpacity={0.7}>
              <View style={gameStyles.arcadeBtnShadow} />
              <View style={[gameStyles.arcadeBtnFace, { backgroundColor: '#0a0f1a' }]}>
                <Text style={[gameStyles.arcadeBtnIcon, { color: '#55ccff' }]}>↺</Text>
              </View>
            </TouchableOpacity>
          </View>

          <View style={gameStyles.controlLabels}>
            <Text style={gameStyles.controlLabel}>MINUS</Text>
            <Text style={[gameStyles.controlLabel, { color: '#00aaff', fontSize: 10 }]}>ADD SCORE</Text>
            <Text style={gameStyles.controlLabel}>RESET</Text>
          </View>
        </View>

        {/* Footer marquee */}
        <View style={gameStyles.marquee}>
          <Text style={gameStyles.marqueeText}>
            © REYNON ARCADE  ·  PLAYER ONE  ·  INSERT COIN TO CONTINUE  ·  1985
          </Text>
        </View>
      </SafeAreaView>
    );
  }


  return (
    <SafeAreaView style={vaporStyles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#00080f" />
      <VaporGrid />

      {/* Sun / horizon orb */}
      <View style={vaporStyles.sunContainer} pointerEvents="none">
        <View style={vaporStyles.sun}>
          {[0, 1, 2, 3, 4].map((i) => (
            <View key={i} style={[vaporStyles.sunStripe, { top: 20 + i * 12 }]} />
          ))}
        </View>
      </View>

      {/* Header */}
      <View style={vaporStyles.header}>
        <View>
          <Text style={vaporStyles.brandEye}>▲ R E Y N O N</Text>
          <Text style={vaporStyles.brandSub}>V A P O R W A V E</Text>
        </View>
        <TouchableOpacity style={vaporStyles.modeBtn} onPress={switchTheme} activeOpacity={0.8}>
          <Text style={vaporStyles.modeBtnText}>▶ ARCADE</Text>
        </TouchableOpacity>
      </View>

      {/* Main score display */}
      <View style={vaporStyles.scoreBlock}>
        <Text style={vaporStyles.scoreEyebrow}>P L A Y E R  S C O R E</Text>
        <Animated.Text style={[vaporStyles.scoreNumber, { transform: [{ scale: scoreScale }] }]}>
          {count.toString().padStart(4, '0')}
        </Animated.Text>
      </View>

      {/* Combo */}
      <Animated.View style={[vaporStyles.comboBurst, { transform: [{ scale: comboScale }] }]}>
        <Text style={vaporStyles.comboText}>×{combo} COMBO!</Text>
      </Animated.View>

      {/* Chrome action buttons */}
      <View style={vaporStyles.btnRow}>
        <TouchableOpacity style={vaporStyles.chromeBtn} onPress={minusCount} activeOpacity={0.7}>
          <View style={vaporStyles.chromeBtnInner}>
            <Text style={vaporStyles.chromeBtnSymbol}>−</Text>
            <Text style={vaporStyles.chromeBtnLabel}>MINUS</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[vaporStyles.chromeBtn, vaporStyles.chromeBtnPrimary]} onPress={addCount} activeOpacity={0.7}>
          <View style={vaporStyles.chromeBtnInner}>
            <Text style={[vaporStyles.chromeBtnSymbol, { color: '#00080f', fontSize: 32 }]}>+</Text>
            <Text style={[vaporStyles.chromeBtnLabel, { color: '#00080f' }]}>ADD</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={vaporStyles.chromeBtn} onPress={resetCount} activeOpacity={0.7}>
          <View style={vaporStyles.chromeBtnInner}>
            <Text style={vaporStyles.chromeBtnSymbol}>↺</Text>
            <Text style={vaporStyles.chromeBtnLabel}>RESET</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Stats strip */}
      <View style={vaporStyles.statsStrip}>
        <View style={vaporStyles.stat}>
          <Text style={vaporStyles.statVal}>{INITIAL_COUNT}</Text>
          <Text style={vaporStyles.statLabel}>BASE</Text>
        </View>
        <View style={vaporStyles.statDivider} />
        <View style={vaporStyles.stat}>
          <Text style={[vaporStyles.statVal, { color: '#ffffff' }]}>
            {count}
          </Text>
          <Text style={vaporStyles.statLabel}>SCORE</Text>
        </View>
        <View style={vaporStyles.statDivider} />
        <View style={vaporStyles.stat}>
          <Text style={[vaporStyles.statVal, { color: '#00ccff' }]}>{combo > 1 ? combo : '—'}</Text>
          <Text style={vaporStyles.statLabel}>COMBO</Text>
        </View>
      </View>

      {/* Footer */}
      <Text style={vaporStyles.footer}>A E S T H E T I C  ·  1 9 8 4</Text>
    </SafeAreaView>
  );
};

export default App;


const gameStyles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#00080f',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  coinSlot: {
    alignItems: 'center',
    gap: 4,
  },
  coinSlotHole: {
    width: 28,
    height: 5,
    backgroundColor: '#001833',
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#00aaff30',
  },
  coinText: {
    color: '#00aaff60',
    fontSize: 7,
    fontWeight: '700',
    letterSpacing: 1.5,
    fontFamily: 'monospace',
  },
  headerCenter: { alignItems: 'center' },
  arcadeTitle: {
    color: '#00aaff',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 8,
    fontFamily: 'monospace',
    textShadowColor: '#00aaff70',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 16,
  },
  titleUnderline: {
    height: 1,
    width: '100%',
    backgroundColor: '#00aaff30',
    marginTop: 3,
  },
  modeBtn: {
    borderWidth: 1,
    borderColor: '#00aaff40',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  modeBtnText: {
    color: '#00aaff90',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    fontFamily: 'monospace',
  },


  cabinet: {
    width: '100%',
    alignItems: 'center',
  },
  cabinetScreen: {
    width: '100%',
    backgroundColor: '#000a14',
    borderRadius: 8,
    borderWidth: 3,
    borderColor: '#002244',
    padding: 3,
    shadowColor: '#00aaff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
  },
  screenBezel: {
    backgroundColor: '#000d1a',
    borderRadius: 5,
    padding: 20,
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: '#00aaff15',
  },
  screenLabel: {
    color: '#00aaff60',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 4,
    fontFamily: 'monospace',
  },
  screenFooter: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#00aaff15',
  },
  deltaText: {
    fontSize: 16,
    fontWeight: '800',
    fontFamily: 'monospace',
    textShadowColor: '#00aaff60',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  hiscoreLabel: {
    color: '#00aaff55',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 2,
    fontFamily: 'monospace',
  },
  cabinetStripe: {
    width: '80%',
    height: 6,
    backgroundColor: '#001428',
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: '#002a55',
  },


  comboBurst: {
    backgroundColor: '#00aaff20',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#00aaff40',
  },
  comboText: {
    color: '#00aaff',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 3,
    fontFamily: 'monospace',
    textShadowColor: '#00aaff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },


  controlPanel: { width: '100%', alignItems: 'center', gap: 8 },
  controlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  arcadeBtn: { position: 'relative', width: 68, height: 68 },
  arcadeBtnShadow: {
    position: 'absolute',
    top: 5,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#000814',
    borderRadius: 34,
  },
  arcadeBtnFace: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 5,
    backgroundColor: '#0a1e35',
    borderRadius: 34,
    borderWidth: 2,
    borderColor: '#00aaff40',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arcadeBtnIcon: {
    color: '#00aaff',
    fontSize: 22,
    fontWeight: '900',
    fontFamily: 'monospace',
    textShadowColor: '#00aaff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },
  bigBtn: { position: 'relative', width: 92, height: 92 },
  bigBtnFace: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 6,
    backgroundColor: '#002a50',
    borderRadius: 46,
    borderWidth: 3,
    borderColor: '#00aaff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigBtnIcon: {
    color: '#00aaff',
    fontSize: 30,
    fontWeight: '900',
    fontFamily: 'monospace',
    textShadowColor: '#00aaff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
  controlLabels: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    gap: 28,
  },
  controlLabel: {
    color: '#00aaff50',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.5,
    fontFamily: 'monospace',
    width: 68,
    textAlign: 'center',
  },


  marquee: {
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#00aaff20',
    paddingTop: 8,
  },
  marqueeText: {
    color: '#00aaff40',
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 2,
    fontFamily: 'monospace',
    textAlign: 'center',
  },
});


const vaporStyles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#00080f',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },


  sunContainer: {
    position: 'absolute',
    top: 120,
    alignSelf: 'center',
    alignItems: 'center',
  },
  sun: {
    width: 140,
    height: 70,
    backgroundColor: '#1a7fff',
    borderRadius: 70,
    overflow: 'hidden',
    opacity: 0.18,
  },
  sunStripe: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 7,
    backgroundColor: '#00080f',
  },


  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  brandEye: {
    color: '#1a7fff',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 4,
    textShadowColor: '#1a7fff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
  brandSub: {
    color: '#00ccff',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 5,
    marginTop: 2,
    textShadowColor: '#00ccff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  modeBtn: {
    borderWidth: 1,
    borderColor: '#1a7fff60',
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#1a7fff10',
  },
  modeBtnText: {
    color: '#1a7fff',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },


  scoreBlock: {
    alignItems: 'center',
    zIndex: 10,
    marginTop: 20,
  },
  scoreEyebrow: {
    color: '#ffffff30',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 5,
    marginBottom: 8,
  },
  scoreNumber: {
    color: '#ffffff',
    fontSize: 80,
    fontWeight: '900',
    letterSpacing: 8,
    lineHeight: 88,
    textShadowColor: '#1a7fff',
    textShadowOffset: { width: 2, height: 0 },
    textShadowRadius: 0,
  },
  scoreDelta: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 2,
    marginTop: 6,
    textShadowColor: '#00ccff50',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },


  comboBurst: {
    borderWidth: 1,
    borderColor: '#1a7fff',
    borderRadius: 2,
    paddingHorizontal: 16,
    paddingVertical: 6,
    backgroundColor: '#1a7fff15',
    zIndex: 10,
  },
  comboText: {
    color: '#1a7fff',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 4,
    textShadowColor: '#1a7fff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },

 
  btnRow: {
    flexDirection: 'row',
    gap: 14,
    zIndex: 10,
  },
  chromeBtn: {
    width: 90,
    height: 90,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ffffff25',
    backgroundColor: '#ffffff08',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chromeBtnPrimary: {
    width: 110,
    height: 110,
    backgroundColor: '#1a7fff',
    borderColor: '#1a7fff',
    borderRadius: 55,
    shadowColor: '#1a7fff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
  },
  chromeBtnInner: { alignItems: 'center', gap: 2 },
  chromeBtnSymbol: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '200',
    lineHeight: 34,
  },
  chromeBtnLabel: {
    color: '#ffffff60',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
  },


  statsStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff06',
    borderWidth: 1,
    borderColor: '#ffffff12',
    borderRadius: 6,
    paddingHorizontal: 20,
    paddingVertical: 12,
    width: '100%',
    zIndex: 10,
  },
  stat: { flex: 1, alignItems: 'center' },
  statVal: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 2,
    textShadowColor: '#00ccff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  statLabel: {
    color: '#ffffff40',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 3,
    marginTop: 3,
  },
  statDivider: { width: 1, height: 32, backgroundColor: '#ffffff15' },


  footer: {
    color: '#ffffff25',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 4,
    zIndex: 10,
  },
});