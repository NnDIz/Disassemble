import { useEffect, useMemo, useState } from 'react';
import { Box, Cpu, Layers3, Search, RotateCcw, Maximize2, ChevronRight, CircleHelp, SlidersHorizontal, CircuitBoard, Sparkles, Menu, X, ScanEye, Crosshair, RotateCw } from 'lucide-react';
import { ModelViewer } from './components/ModelViewer';
import { modelCatalog } from './data/models';
import { useExplorerStore } from './store/useExplorerStore';

const categories = [
  { name: 'Всё', count: '03', icon: Layers3 },
  { name: 'Электроника', count: '01', icon: CircuitBoard },
  { name: 'Компьютерная техника', count: '01', icon: Cpu },
  { name: 'Механизмы', count: '01', icon: SlidersHorizontal },
  { name: 'Транспорт', count: '—', icon: Box },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState('Всё');
  const [activeModelId, setActiveModelId] = useState('silicon-core-x1');
  const activeModel = modelCatalog.find((model) => model.id === activeModelId) ?? modelCatalog[0];
  const [query, setQuery] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [tab, setTab] = useState<'overview' | 'components'>('components');
  const selectedId = useExplorerStore((s) => s.selectedId);
  const setSelected = useExplorerStore((s) => s.setSelected);
  const explode = useExplorerStore((s) => s.explode);
  const setExplode = useExplorerStore((s) => s.setExplode);
  const xray = useExplorerStore((s) => s.xray);
  const setXray = useExplorerStore((s) => s.setXray);
  const isolateSelected = useExplorerStore((s) => s.isolateSelected);
  const setIsolateSelected = useExplorerStore((s) => s.setIsolateSelected);
  const autoRotate = useExplorerStore((s) => s.autoRotate);
  const setAutoRotate = useExplorerStore((s) => s.setAutoRotate);
  const resetCamera = useExplorerStore((s) => s.resetCamera);
  useEffect(() => {
    setSelected(activeModel.components[0]?.id ?? '');
    setExplode(0);
    setXray(false);
    setIsolateSelected(false);
    resetCamera();
  }, [activeModelId]);
  const selected = useMemo(() => activeModel.components.find((p) => p.id === selectedId) ?? activeModel.components[0], [selectedId, activeModel]);
  const filtered = activeModel.components.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
  const visibleModels = modelCatalog.filter((model) => activeCategory === 'Всё' || model.category === activeCategory);
  useEffect(() => {
    if (visibleModels.length > 0 && !visibleModels.some((model) => model.id === activeModelId)) {
      setActiveModelId(visibleModels[0].id);
    }
  }, [activeCategory, activeModelId]);
  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        document.getElementById('component-search')?.focus();
      }
      if (event.key === 'Escape') setQuery('');
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><Box size={19} /></span><span>DISASSEMBLE<span className="brand-dot">.</span><small>ENGINEERING EXPLORER</small></span></a>
        <nav className="top-nav"><a className="nav-active" href="#explore">Исследовать</a><a href="#library">Библиотека</a><a href="#about">О проекте</a></nav>
        <div className="top-actions"><span className="status-pill"><i /> СИСТЕМА АКТИВНА</span><button className="icon-button mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Открыть меню">{mobileMenu ? <X /> : <Menu />}</button><div className="avatar">D</div></div>
      </header>

      {mobileMenu && <div className="mobile-menu"><a href="#explore" onClick={() => setMobileMenu(false)}>Исследовать</a><a href="#library" onClick={() => setMobileMenu(false)}>Библиотека</a><a href="#about" onClick={() => setMobileMenu(false)}>О проекте</a></div>}

      <main id="explore">
        <section className="intro-row"><div><div className="eyebrow"><span /> ВИРТУАЛЬНАЯ ЛАБОРАТОРИЯ ИНЖЕНЕРИИ</div><h1>Пойми, как устроен<br /><span>этот мир.</span></h1><p className="intro-copy">Исследуй реальные принципы работы вещей. Разбирай сложные устройства на компоненты и изучай каждую деталь в интерактивном 3D.</p></div><div className="intro-stat"><strong>03</strong><span>ОБЪЕКТА В БИБЛИОТЕКЕ</span><div className="stat-line" /></div></section>

        <section className="workspace">
          <aside className="sidebar">
            <div className="side-heading">КАТЕГОРИИ <span>03 / 05</span></div>
            <div className="category-list">{categories.map(({ name, count, icon: Icon }) => <button key={name} className={activeCategory === name ? 'category active' : 'category'} onClick={() => setActiveCategory(name)}><Icon size={16} /><span>{name}</span><small>{count}</small></button>)}</div>
            <div className="side-divider" />
            <div className="side-heading">БИБЛИОТЕКА <span>03</span></div>
            {visibleModels.map((model) => <button key={model.id} className={activeModelId === model.id ? 'library-card selected' : 'library-card'} onClick={() => setActiveModelId(model.id)}><div className="library-thumb">{model.id === 'silicon-core-x1' ? <Cpu size={24} /> : model.id === 'smartphone-s01' ? <CircuitBoard size={24} /> : <SlidersHorizontal size={24} />}</div><div><strong>{model.name}</strong><small>{model.category} · {model.componentCount} компонентов</small><span className="level">{model.difficulty.toUpperCase()} УРОВЕНЬ</span></div></button>)}{visibleModels.length === 0 && <div className="category-empty">В этой категории пока нет опубликованных объектов.</div>}
            <div className="sidebar-note"><Sparkles size={15} /><span>Новые объекты будут появляться по мере развития библиотеки.</span></div>
          </aside>

          <section className="model-workspace">
            <div className="model-toolbar"><div><span className="crumb">БИБЛИОТЕКА</span><ChevronRight size={13} /><strong>{activeModel.name}</strong></div><div className="toolbar-actions">
                <span className="live-tag">PROCEDURAL / 3D</span>
                <button className={xray ? 'icon-button toolbar-toggle active' : 'icon-button toolbar-toggle'} title="Рентгеновский режим" aria-pressed={xray} onClick={() => setXray(!xray)}><ScanEye size={16} /></button>
                <button className={isolateSelected ? 'icon-button toolbar-toggle active' : 'icon-button toolbar-toggle'} title="Изолировать выбранную деталь" aria-pressed={isolateSelected} onClick={() => setIsolateSelected(!isolateSelected)}><Crosshair size={16} /></button>
                <button className={autoRotate ? 'icon-button toolbar-toggle active' : 'icon-button toolbar-toggle'} title="Автоматическое вращение" aria-pressed={autoRotate} onClick={() => setAutoRotate(!autoRotate)}><RotateCw size={16} /></button>
                <button className="icon-button" title="Сбросить камеру" onClick={resetCamera}><RotateCcw size={16} /></button>
                <button className="icon-button" title="Полноэкранный режим" onClick={() => document.querySelector('.viewer-canvas')?.requestFullscreen()}><Maximize2 size={16} /></button>
              </div></div>
            <ModelViewer components={activeModel.components} />
            <div className="explosion-control"><div className="control-label"><span><Layers3 size={15} /> СТЕПЕНЬ РАЗБОРКИ</span><strong>{Math.round(explode * 100)}<small>%</small></strong></div><div className="explosion-presets"><button onClick={() => setExplode(0)}>Собрать</button><button onClick={() => setExplode(0.5)}>50%</button><button onClick={() => setExplode(1)}>Разобрать</button></div><input aria-label="Степень разборки" type="range" min="0" max="1" step="0.01" value={explode} onChange={(e) => setExplode(Number(e.target.value))} style={{ '--range-progress': explode * 100 + '%' } as React.CSSProperties} /><div className="range-labels"><span>СОБРАНО</span><span>РАЗОБРАНО</span></div></div>
            <div className="model-caption"><div><span className="caption-index">01</span><div><strong>{activeModel.name}</strong><small>{activeModel.description}</small></div></div><span className="component-total">{activeModel.componentCount} УЗЛОВ</span></div>
          </section>

          <aside className="inspector">
            <div className="inspector-tabs"><button className={tab === 'components' ? 'tab active' : 'tab'} onClick={() => setTab('components')}>Компоненты</button><button className={tab === 'overview' ? 'tab active' : 'tab'} onClick={() => setTab('overview')}>Обзор</button></div>
            {tab === 'components' ? <><div className="inspector-title"><div><span>СТРУКТУРА ОБЪЕКТА</span><strong>Компоненты <small>({filtered.length})</small></strong></div><button className="icon-button"><SlidersHorizontal size={15} /></button></div><label className="search-box"><Search size={15} /><input id="component-search" placeholder="Найти компонент..." value={query} onChange={(e) => setQuery(e.target.value)} /><kbd>Ctrl K</kbd></label><div className="component-list">{filtered.map((part, index) => <button key={part.id} className={selectedId === part.id ? 'component-row active' : 'component-row'} style={{ paddingLeft: part.parentId ? 24 : 7 }} onClick={() => setSelected(part.id)}><span className="component-number">{String(index + 1).padStart(2, '0')}</span><span className="component-swatch" style={{ background: part.color }} /><span className="component-name">{part.name}<small>{part.parentId ? '↳ Вложенный компонент' : part.kind === 'silicon' ? 'Полупроводниковый узел' : part.kind === 'contact' || part.kind === 'detail' ? 'Контактная система' : 'Корпусной элемент'}</small></span><ChevronRight size={14} /></button>)}{filtered.length === 0 && <div className="empty-search">Ничего не найдено. Попробуй другое название.</div>}</div></> : <div className="overview-panel"><span>ОБ ОБЪЕКТЕ</span><h3>{activeModel.name}</h3><p>{activeModel.description}</p><div className="overview-metric"><strong>{activeModel.componentCount}</strong><span>смоделированных компонентов</span></div><div className="overview-metric"><strong>3D</strong><span>процедурная геометрия</span></div><div className="overview-disclaimer">Учебная модель. Геометрия и компоновка условные и не являются точной копией конкретного серийного устройства.</div></div>}
            <div className="detail-panel"><div className="detail-kicker">ВЫБРАННЫЙ КОМПОНЕНТ</div><div className="detail-heading"><span className="detail-icon"><Cpu size={17} /></span><h3>{selected.name}</h3></div><p>{selected.description}</p><div className="detail-section"><span>НАЗНАЧЕНИЕ</span><p>{selected.purpose}</p></div><div className="detail-meta"><div><span>МАТЕРИАЛ</span><strong>{selected.material}</strong></div><div><span>ТИП</span><strong>{selected.kind.toUpperCase()}</strong></div></div><button className="learn-more" onClick={() => setTab('overview')}><CircleHelp size={15} /> Обзор устройства <ChevronRight size={14} /></button></div>
          </aside>
        </section>

        <section className="bottom-strip" id="library"><div><span className="bottom-icon"><Sparkles size={17} /></span><div><strong>Это только начало.</strong><small>Disassemble будет расти вместе с твоим любопытством.</small></div></div><span className="build-label">BUILD 0.2.0 <i /> EARLY ACCESS</span></section>
      </main>
      <footer id="about"><span>DISASSEMBLE © 2026</span><span>UNDERSTAND EVERYTHING.</span><span>СОЗДАНО ДЛЯ ЛЮБОЗНАТЕЛЬНЫХ</span></footer>
    </div>
  );
}