import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as i}from"./index-BO-NyGGJ.js";import{f as l}from"./index-3sSWLqo1.js";/* empty css                */import{M as c,r as le,C as g,P as w,F as j,L as de,D as ce,a as re}from"./Map-Bc7gpCfw.js";import{M as ue}from"./Marker-sSmuntDT.js";import"./index-yBjzXJbu.js";import"./index-BhKFW7zb.js";import"./index-BO2TEXkE.js";import"./CalloutContainer-CMY7Avij.js";const p="eyJraWQiOiJGRzc2RENGWDNQIiwidHlwIjoiSldUIiwiYWxnIjoiRVMyNTYifQ.eyJpc3MiOiJXNDdFMkxTNVk5IiwiaWF0IjoxNzYwODU1NzczLCJvcmlnaW4iOiJuaWNvbGFwcHMuZ2l0aHViLmlvIiwiZXhwIjoxODIzNjcwMDAwfQ.O21_P7pKUebQz8hIbhgATDpZu_y-VULx4ZoVw818vHnRI6g6ONs-pfo6I49xfO3TQ07Wa6mlO-8NPQBwPvMQZQ",m=t=>({options:Object.values(t).filter(a=>typeof a=="number"),control:{type:"inline-radio",labels:Object.values(t).filter(a=>typeof a=="string")}}),Me={title:"Components/Map",component:c,args:{token:p,onLoad:l(),onRegionChangeStart:l(),onRegionChangeEnd:l(),onMapTypeChange:l(),onSingleTap:l(),onDoubleTap:l(),onLongPress:l(),onClick:l(),onMouseMove:l(),onMouseDown:l(),onMouseUp:l(),onUserLocationChange:l(),onUserLocationError:l()},argTypes:{colorScheme:m(g),mapType:m(re),distances:m(ce),loadPriority:m(de),showsCompass:m(j),showsScale:m(j)},parameters:{layout:"fullscreen"}},T=t=>e.jsx(c,{...t}),D=T.bind({}),x=t=>e.jsx("div",{style:{width:"300px",height:"200px"},children:e.jsx(c,{...t})}),L=T.bind({});L.args={colorScheme:g.Dark,mapType:re.MutedStandard,showsMapTypeControl:!1,showsUserLocationControl:!0,paddingLeft:16,paddingRight:16,paddingTop:32,paddingBottom:32};const k=T.bind({});k.args={cameraBoundary:{centerLatitude:40.444,centerLongitude:-79.945,latitudeDelta:.006,longitudeDelta:.008},initialRegion:{centerLatitude:40.44316701238923,centerLongitude:-79.9431147637379,latitudeDelta:.006337455593801167,longitudeDelta:.011960061265583022},minCameraDistance:100,maxCameraDistance:1e3};const b=()=>{const[t,a]=i.useState(g.Light),o=[{name:"Light",value:g.Light,id:i.useId()},{name:"Dark",value:g.Dark,id:i.useId()},{name:"Auto",value:g.Auto,id:i.useId()}];return e.jsxs(e.Fragment,{children:[e.jsx(c,{token:p,colorScheme:t,paddingBottom:44}),e.jsx("div",{className:"map-overlay",children:e.jsx("div",{className:"map-overlay-box",children:o.map(n=>e.jsxs("label",{htmlFor:n.id,children:[e.jsx("input",{id:n.id,type:"radio",name:"theme",value:n.value,onChange:()=>a(n.value),checked:t===n.value}),n.name]}))})})]})},M=()=>{const[t,a]=i.useState([]),o=(n,d)=>r=>{const{latitude:s,longitude:u}=r.toCoordinates(),S={latitude:s,longitude:u,title:n,color:d};a([...t,S])};return e.jsx(c,{token:p,onSingleTap:o("Single tap","#30b0c7"),onDoubleTap:o("Double tap","#5856d7"),onLongPress:o("Long press","#ff9500"),isZoomEnabled:!1,children:t.map(({latitude:n,longitude:d,title:r,color:s},u)=>e.jsx(ue,{latitude:n,longitude:d,title:r,subtitle:`(${n}, ${d})`,color:s},u))})},h=()=>{const t=i.useMemo(()=>({centerLatitude:40.7538,centerLongitude:-73.986,latitudeDelta:.03,longitudeDelta:.03}),[]),a=i.useMemo(()=>Object.values(w).filter(r=>typeof r=="string").map(r=>w[r]),[]),[o,n]=i.useState(()=>a.map(()=>!0)),d=i.useId();return e.jsxs(e.Fragment,{children:[e.jsx(c,{token:p,initialRegion:t,showsMapTypeControl:!1,includedPOICategories:a.filter((r,s)=>o[s])}),e.jsx("div",{className:"map-overlay map-overlay-top",children:e.jsx("div",{className:"map-overlay-box map-overlay-options",children:a.map((r,s)=>e.jsxs("label",{htmlFor:d+s,children:[e.jsx("input",{id:d+s,type:"checkbox",checked:o[s],onChange:()=>{const u=[...o];u[s]=!o[s],n(u)}}),w[r]]},r))})})]})};h.storyName="Point of Interest Filter";function I({label:t,value:a}){const o=i.useId();return e.jsxs("label",{className:"form-group",htmlFor:o,children:[t,e.jsx("input",{id:o,type:"text",className:"input",value:a,readOnly:!0})]})}const f=()=>{const[t,a]=i.useState(46.94869130019719),[o,n]=i.useState(7.447300186911917),[d,r]=i.useState(.010188625378894756),[s,u]=i.useState(.024314821659999097),S=i.useMemo(()=>({centerLatitude:t,centerLongitude:o,latitudeDelta:d,longitudeDelta:s}),[]);return e.jsxs(e.Fragment,{children:[e.jsx(c,{token:p,initialRegion:S,onRegionChangeEnd:C=>{a(C.centerLatitude),n(C.centerLongitude),r(C.latitudeDelta),u(C.longitudeDelta)}}),e.jsx("div",{className:"map-overlay map-overlay-top",children:e.jsxs("div",{className:"map-overlay-box map-overlay-inputs",children:[e.jsx(I,{label:"Center latitude",value:t.toString()}),e.jsx(I,{label:"Center longitude",value:o.toString()}),e.jsx(I,{label:"Latitude delta",value:d.toString()}),e.jsx(I,{label:"Longitude delta",value:s.toString()})]})})]})},v=()=>{const t=i.useMemo(()=>({centerLatitude:40.7538,centerLongitude:-73.986,latitudeDelta:.03,longitudeDelta:.03}),[]);return e.jsx(c,{token:async()=>(await new Promise(a=>{setTimeout(a,50)}),p),initialRegion:t,showsMapTypeControl:!1})};v.storyName="Token Provider Function";const y=()=>{const t=i.useMemo(()=>({centerLatitude:40.7538,centerLongitude:-73.986,latitudeDelta:.03,longitudeDelta:.03}),[]);return e.jsx(c,{load:a=>new Promise(o=>{const n=document.createElement("script");window.initMapKit=()=>{delete window.initMapKit,window.mapkit.init({authorizationCallback:d=>{le(a).then(d)}}),o()},n.src="https://cdn.apple-mapkit.com/mk/5.x.x/mapkit.core.js",n.dataset.callback="initMapKit",n.dataset.libraries="map",n.crossOrigin="anonymous",typeof a=="string"&&(n.dataset.initialToken=a),document.head.appendChild(n)}),token:p,initialRegion:t,showsMapTypeControl:!1})};y.storyName="Custom `load` Function";x.__docgenInfo={description:"",methods:[],displayName:"FixedSize"};b.__docgenInfo={description:"",methods:[],displayName:"LiveStateUpdate"};M.__docgenInfo={description:"",methods:[],displayName:"MapInteractionEvents"};h.__docgenInfo={description:"",methods:[],displayName:"PointOfInterestFilters"};f.__docgenInfo={description:"",methods:[],displayName:"RegionChangeEvent"};v.__docgenInfo={description:"",methods:[],displayName:"TokenProvider"};y.__docgenInfo={description:"",methods:[],displayName:"CustomLoadFunction"};var R,N,E;D.parameters={...D.parameters,docs:{...(R=D.parameters)==null?void 0:R.docs,source:{originalSource:"args => <Map {...args} />",...(E=(N=D.parameters)==null?void 0:N.docs)==null?void 0:E.source}}};var O,P,F;x.parameters={...x.parameters,docs:{...(O=x.parameters)==null?void 0:O.docs,source:{originalSource:`args => <div style={{
  width: '300px',
  height: '200px'
}}>
    <Map {...args} />
  </div>`,...(F=(P=x.parameters)==null?void 0:P.docs)==null?void 0:F.source}}};var _,z,U;L.parameters={...L.parameters,docs:{...(_=L.parameters)==null?void 0:_.docs,source:{originalSource:"args => <Map {...args} />",...(U=(z=L.parameters)==null?void 0:z.docs)==null?void 0:U.source}}};var A,K,H;k.parameters={...k.parameters,docs:{...(A=k.parameters)==null?void 0:A.docs,source:{originalSource:"args => <Map {...args} />",...(H=(K=k.parameters)==null?void 0:K.docs)==null?void 0:H.source}}};var Q,W,J;b.parameters={...b.parameters,docs:{...(Q=b.parameters)==null?void 0:Q.docs,source:{originalSource:`() => {
  const [theme, setTheme] = useState(ColorScheme.Light);
  const options: {
    name: string;
    value: ColorScheme;
    id: string;
  }[] = [{
    name: 'Light',
    value: ColorScheme.Light,
    id: useId()
  }, {
    name: 'Dark',
    value: ColorScheme.Dark,
    id: useId()
  }, {
    name: 'Auto',
    value: ColorScheme.Auto,
    id: useId()
  }];
  return <>
      <Map token={token} colorScheme={theme} paddingBottom={44} />

      <div className="map-overlay">
        <div className="map-overlay-box">
          {options.map(option => <label htmlFor={option.id}>
              <input id={option.id} type="radio" name="theme" value={option.value} onChange={() => setTheme(option.value)} checked={theme === option.value} />
              {option.name}
            </label>)}
        </div>
      </div>
    </>;
}`,...(J=(W=b.parameters)==null?void 0:W.docs)==null?void 0:J.source}}};var Z,V,B;M.parameters={...M.parameters,docs:{...(Z=M.parameters)==null?void 0:Z.docs,source:{originalSource:`() => {
  type MarkerData = {
    latitude: number;
    longitude: number;
    title: string;
    color: string;
  };
  const [markers, setMarkers] = useState<MarkerData[]>([]);
  const eventHandler = (title: string, color: string) => (e: MapInteractionEvent) => {
    const {
      latitude,
      longitude
    } = e.toCoordinates();
    const newMarker: MarkerData = {
      latitude,
      longitude,
      title,
      color
    };
    setMarkers([...markers, newMarker]);
  };
  return <Map token={token} onSingleTap={eventHandler('Single tap', '#30b0c7')} onDoubleTap={eventHandler('Double tap', '#5856d7')} onLongPress={eventHandler('Long press', '#ff9500')} isZoomEnabled={false}>
      {markers.map(({
      latitude,
      longitude,
      title,
      color
    }, index) => <Marker latitude={latitude} longitude={longitude} title={title} subtitle={\`(\${latitude}, \${longitude})\`} color={color}
    // eslint-disable-next-line react/no-array-index-key
    key={index} />)}
    </Map>;
}`,...(B=(V=M.parameters)==null?void 0:V.docs)==null?void 0:B.source}}};var $,G,Y;h.parameters={...h.parameters,docs:{...($=h.parameters)==null?void 0:$.docs,source:{originalSource:`() => {
  const initialRegion: CoordinateRegion = useMemo(() => ({
    centerLatitude: 40.7538,
    centerLongitude: -73.986,
    latitudeDelta: 0.03,
    longitudeDelta: 0.03
  }), []);
  const categories: PointOfInterestCategory[] = useMemo(() => (Object.values(PointOfInterestCategory) as Array<keyof typeof PointOfInterestCategory>).filter(val => typeof val === 'string').map(str => PointOfInterestCategory[str]), []);
  const [isEnabled, setIsEnabled] = useState(() => categories.map(() => true));
  const idPrefix = useId();
  return <>
      <Map token={token} initialRegion={initialRegion} showsMapTypeControl={false} includedPOICategories={categories.filter((_, index) => isEnabled[index])} />

      <div className="map-overlay map-overlay-top">
        <div className="map-overlay-box map-overlay-options">
          {categories.map((category, categoryIndex) => <label key={category} htmlFor={idPrefix + categoryIndex}>
              <input id={idPrefix + categoryIndex} type="checkbox" checked={isEnabled[categoryIndex]} onChange={() => {
            const newIsEnabled = [...isEnabled];
            newIsEnabled[categoryIndex] = !isEnabled[categoryIndex];
            setIsEnabled(newIsEnabled);
          }} />
              {PointOfInterestCategory[category]}
            </label>)}
        </div>
      </div>
    </>;
}`,...(Y=(G=h.parameters)==null?void 0:G.docs)==null?void 0:Y.source}}};var X,q,ee;f.parameters={...f.parameters,docs:{...(X=f.parameters)==null?void 0:X.docs,source:{originalSource:`() => {
  const [centerLatitude, setCenterLatitude] = useState(46.94869130019719);
  const [centerLongitude, setCenterLongitude] = useState(7.447300186911917);
  const [latitudeDelta, setLatitudeDelta] = useState(0.010188625378894756);
  const [longitudeDelta, setLongitudeDelta] = useState(0.024314821659999097);
  const initialRegion: CoordinateRegion = useMemo(() => ({
    centerLatitude,
    centerLongitude,
    latitudeDelta,
    longitudeDelta
  }), []);
  return <>
      <Map token={token} initialRegion={initialRegion} onRegionChangeEnd={region => {
      setCenterLatitude(region.centerLatitude);
      setCenterLongitude(region.centerLongitude);
      setLatitudeDelta(region.latitudeDelta);
      setLongitudeDelta(region.longitudeDelta);
    }} />

      <div className="map-overlay map-overlay-top">
        <div className="map-overlay-box map-overlay-inputs">
          <ReadOnlyInput label="Center latitude" value={centerLatitude.toString()} />
          <ReadOnlyInput label="Center longitude" value={centerLongitude.toString()} />
          <ReadOnlyInput label="Latitude delta" value={latitudeDelta.toString()} />
          <ReadOnlyInput label="Longitude delta" value={longitudeDelta.toString()} />
        </div>
      </div>
    </>;
}`,...(ee=(q=f.parameters)==null?void 0:q.docs)==null?void 0:ee.source}}};var te,ne,ae;v.parameters={...v.parameters,docs:{...(te=v.parameters)==null?void 0:te.docs,source:{originalSource:`() => {
  const initialRegion: CoordinateRegion = useMemo(() => ({
    centerLatitude: 40.7538,
    centerLongitude: -73.986,
    latitudeDelta: 0.03,
    longitudeDelta: 0.03
  }), []);

  // Simulates a short-lived token from your backend. MapKit may call this
  // again during a session when it needs a fresh JWT.
  return <Map token={async () => {
    await new Promise(r => {
      setTimeout(r, 50);
    });
    return token;
  }} initialRegion={initialRegion} showsMapTypeControl={false} />;
}`,...(ae=(ne=v.parameters)==null?void 0:ne.docs)==null?void 0:ae.source}}};var oe,ie,se;y.parameters={...y.parameters,docs:{...(oe=y.parameters)==null?void 0:oe.docs,source:{originalSource:`() => {
  const initialRegion: CoordinateRegion = useMemo(() => ({
    centerLatitude: 40.7538,
    centerLongitude: -73.986,
    latitudeDelta: 0.03,
    longitudeDelta: 0.03
  }), []);
  return <Map load={customLoadToken => new Promise(resolve => {
    const element = document.createElement('script');
    // @ts-ignore-next-line
    window.initMapKit = () => {
      // @ts-ignore-next-line
      delete window.initMapKit;
      window.mapkit.init({
        authorizationCallback: done => {
          resolveMapKitToken(customLoadToken).then(done);
        }
      });
      resolve();
    };
    element.src = 'https://cdn.apple-mapkit.com/mk/5.x.x/mapkit.core.js';
    element.dataset.callback = 'initMapKit';
    element.dataset.libraries = 'map';
    element.crossOrigin = 'anonymous';
    // initialToken only accepts a string JWT
    if (typeof customLoadToken === 'string') {
      element.dataset.initialToken = customLoadToken;
    }
    document.head.appendChild(element);
  })} token={token} initialRegion={initialRegion} showsMapTypeControl={false} />;
}`,...(se=(ie=y.parameters)==null?void 0:ie.docs)==null?void 0:se.source}}};const fe=["Empty","FixedSize","CustomizedAppearance","RegionLock","LiveStateUpdate","MapInteractionEvents","PointOfInterestFilters","RegionChangeEvent","TokenProvider","CustomLoadFunction"];export{y as CustomLoadFunction,L as CustomizedAppearance,D as Empty,x as FixedSize,b as LiveStateUpdate,M as MapInteractionEvents,h as PointOfInterestFilters,f as RegionChangeEvent,k as RegionLock,v as TokenProvider,fe as __namedExportsOrder,Me as default};
