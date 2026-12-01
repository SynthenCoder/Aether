import React from 'react';

type State = {failed:boolean};
export default class SceneErrorBoundary extends React.Component<React.PropsWithChildren, State> {
  state:State = {failed:false};
  static getDerivedStateFromError():State { return {failed:true}; }
  componentDidCatch(error:Error) { console.error('3D scene failed to render:', error); }
  render() {
    if (this.state.failed) return <main className="scene-fallback" role="alert"><h1>3D view unavailable</h1><p>The browser could not render this scene. Try updating your browser, enabling hardware acceleration, or using a device with WebGL support.</p><button onClick={()=>this.setState({failed:false})}>Try again</button></main>;
    return this.props.children;
  }
}
