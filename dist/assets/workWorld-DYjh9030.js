import{e as ye,f as oa,B as Ie,F as Pe,g as de,U as to,V as we,h as mt,H as gt,N as Sa,i as Ta,C as U,j as re,A as Ce,M as Ke,R as _a,k as Ca,l as Aa,m as Pa,n as za,o as Fa,p as aa,q as ka,r as Da,s as Ra,S as Je,P as Vt,t as ht,u as oo,v as sa,w as ia,x as wo,G as st,y as Ia,z as na,E as He,J as tt,K as Ea,Q as Lo,X as ut,Y as St,Z as Tt,_ as Gt,I as Ht,$ as Ot,a0 as Ge,a1 as Uo,a2 as La,T as To,a3 as Ua,a4 as it,a5 as $t,a6 as Ue,a7 as Wo,a8 as qt,a9 as De,aa as Wa,a as xe,ab as ra,ac as la,ad as Ba,ae as Oa,af as ca,d as _t,c as ot,ag as je,L as _o,ah as ua,ai as Na,W as Va,aj as io,ak as Ga,al as Ha,am as $a,an as Bo}from"./three.module-CKw2FmzU.js";const Zt={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class At{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const qa=new oa(-1,1,1,-1,0,1);class Qa extends Ie{constructor(){super(),this.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pe([0,2,0,0,2,0],2))}}const ja=new Qa;class Co{constructor(e){this._mesh=new ye(ja,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,qa)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ha extends At{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof de?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=to.clone(e.uniforms),this.material=new de({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Co(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Oo extends At{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let i,a;this.inverse?(i=0,a=1):(i=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,i,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class Ya extends At{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Xa{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new we);this._width=n.width,this._height=n.height,t=new mt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ha(Zt),this.copyPass.material.blending=Sa,this.timer=new Ta}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const i=this.passes[s];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),i.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Oo!==void 0&&(i instanceof Oo?n=!0:i instanceof Ya&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new we);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ka extends At{constructor(e,t,n=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new U}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let o,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),e.autoClear=s}}const Za={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ct extends At{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new we(e.x,e.y):new we(256,256),this.clearColor=new U(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new mt(o,i,{type:gt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const m=new mt(o,i,{type:gt,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+c,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);const x=new mt(o,i,{type:gt,depthBuffer:!1});x.texture.name="UnrealBloomPass.v"+c,x.texture.generateMipmaps=!1,this.renderTargetsVertical.push(x),o=Math.round(o/2),i=Math.round(i/2)}const a=Za;this.highPassUniforms=to.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new de({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new we(1/o,1/i),o=Math.round(o/2),i=Math.round(i/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new re(1,1,1),new re(1,1,1),new re(1,1,1),new re(1,1,1),new re(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=to.clone(Zt.uniforms),this.blendMaterial=new de({uniforms:this.copyUniforms,vertexShader:Zt.vertexShader,fragmentShader:Zt.fragmentShader,premultipliedAlpha:!0,blending:Ce,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new U,this._oldClearAlpha=1,this._basic=new Ke,this._fsQuad=new Co(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new we(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const i=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ct.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ct.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=i}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(n*n))/n);const s=[],o=[];for(let i=1;i<e;i+=2){const a=t[i],l=i+1<e?t[i+1]:0,f=a+l;s.push((i*a+(i+1)*l)/f),o.push(f)}return new de({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new we(.5,.5)},direction:{value:new we(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new de({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Ct.BlurDirectionX=new we(1,0);Ct.BlurDirectionY=new we(0,1);const jt={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ja extends At{constructor(){super(),this.isOutputPass=!0,this.uniforms=to.clone(jt.uniforms),this.material=new _a({name:jt.name,uniforms:this.uniforms,vertexShader:jt.vertexShader,fragmentShader:jt.fragmentShader}),this._fsQuad=new Co(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ca.getTransfer(this._outputColorSpace)===Aa&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Pa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===za?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===aa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ka?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Da?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ra&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const no=25,Rt=5,es=31,ts=40,No=3.3,Vo=new re(0,1,0),Ao=r=>Math.max(0,Math.min(1,r)),Yt=r=>(r=Ao(r),r*r*(3-2*r)),Xt=r=>(r=Ao(r),r<.5?2*r*r:1-Math.pow(-2*r+2,2)/2),ke=(r,e,t)=>r+(e-r)*t,Te=r=>{const e=Math.sin(r*127.1+311.7)*43758.5453;return e-Math.floor(e)},Lt=r=>38*Math.sin(r/140)+14*Math.sin(r/57+1.3),xo=r=>38/140*Math.cos(r/140)+14/57*Math.cos(r/57+1.3);function Kt(r,e={}){const t=ts+es*r,n=xo(t),s=-1,o=Math.hypot(n,s),i=n/o,a=s/o,l=-a,f=i,c=.8*Math.sin(r*.9)+.35*Math.sin(r*2.3+1),m=Ao((r-19.7)/4.7),x=.05*Math.sin(r*1.3+.5)+.035*Math.sin(r*3.1)-.27*Math.sin(Math.PI*m)*(.75+.25*Math.cos(m*6)),p=Math.atan2(i,a),h=p+x;return e.x=Lt(t)+l*c,e.z=-t+f*c,e.yaw=h,e.slip=x,e.roadYaw=p,e.dist=t,e.fx=Math.sin(h),e.fz=Math.cos(h),e.rx=-e.fz,e.rz=e.fx,e.pitch=.012*Math.sin(r*3.7)+.006*Math.sin(r*9.1),e.roll=.03*Math.sin(r*1.9)-x*.13+.008*Math.sin(r*7.3),e.steer=Math.max(-.5,Math.min(.5,-x*1.5+.05*Math.sin(r*2.3))),e}function Ut(r,e,t,{repeat:n=!1,srgb:s=!0,aniso:o=4,renderer:i}={}){var f,c;const a=document.createElement("canvas");a.width=r,a.height=e,t(a.getContext("2d"),r,e);const l=new qt(a);return s&&(l.colorSpace=De),n&&(l.wrapS=l.wrapT=Wa),l.anisotropy=Math.min(o,((c=(f=i==null?void 0:i.capabilities)==null?void 0:f.getMaxAnisotropy)==null?void 0:c.call(f))||1),l}function os(r){let e=0,t=0;const n=r.map(c=>(c=(c.index,c),e+=c.attributes.position.count,t+=c.index?c.index.count:c.attributes.position.count,c)),s=new Float32Array(e*3),o=new Float32Array(e*3),i=new Uint32Array(t);let a=0,l=0;for(const c of n){s.set(c.attributes.position.array,a*3),o.set(c.attributes.normal.array,a*3);const m=c.attributes.position.count;if(c.index)for(let x=0;x<c.index.count;x++)i[l++]=c.index.array[x]+a;else for(let x=0;x<m;x++)i[l++]=a+x;a+=m}const f=new Ie;return f.setAttribute("position",new xe(s,3)),f.setAttribute("normal",new xe(o,3)),f.setIndex(new xe(i,1)),f}function It(r,e,t,n){const s=new ra;r.forEach((a,l)=>l?s.lineTo(a[0],a[1]):s.moveTo(a[0],a[1]));const o=Math.max(.01,e-2*t.t),i=new la(s,{depth:o,bevelEnabled:!0,bevelThickness:t.t,bevelSize:t.s,bevelOffset:n,bevelSegments:4,curveSegments:1,steps:1});return i.rotateY(-Math.PI/2),i.translate(o/2,0,0),i.computeBoundingBox(),i}function as(){return Ut(128,128,(r,e,t)=>{const n=r.createRadialGradient(e/2,t/2,0,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.18,"rgba(255,255,255,.55)"),n.addColorStop(.5,"rgba(255,255,255,.12)"),n.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=n,r.fillRect(0,0,e,t)},{srgb:!1})}const ss=`
  varying vec3 vDir;
  void main() { vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }
`,is=`
  precision highp float;
  varying vec3 vDir;
  uniform vec3 uTop, uMid, uHor, uGround, uSun, uSunDir;
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 col = mix(uHor, uMid, smoothstep(0.0, 0.22, h));
    col = mix(col, uTop, smoothstep(0.14, 0.85, h));
    col = mix(col, uGround, smoothstep(0.0, -0.1, h));
    float sd = max(dot(d, uSunDir), 0.0);
    // thin streaky cloud banks, lit from below near the sun
    vec2 cp = d.xz / (abs(h) + 0.16) * vec2(0.9, 2.6);
    float cl = vn(cp * 1.1) * 0.6 + vn(cp * 2.6 + 4.0) * 0.4;
    cl = smoothstep(0.52, 0.85, cl) * smoothstep(0.02, 0.2, h) * (1.0 - smoothstep(0.5, 0.9, h));
    col = mix(col, uHor * 0.55 + uSun * pow(sd, 3.0) * 0.5, cl * 0.6);
    col += uSun * (pow(sd, 5.0) * 0.32 + pow(sd, 40.0) * 0.8 + pow(sd, 900.0) * 7.0);
    gl_FragColor = vec4(col, 1.0);
  }
`,ns=`
  attribute vec4 aP; attribute vec4 aA;
  uniform vec3 uSunDir;
  varying vec2 vUv; varying vec4 vA; varying float vGlow; varying float vDist;
  void main() {
    vec4 mv = viewMatrix * vec4(aP.xyz, 1.0);
    float c = cos(aA.y), s = sin(aA.y);
    vec2 q = position.xy * aP.w;
    mv.xy += vec2(c * q.x - s * q.y, s * q.x + c * q.y);
    gl_Position = projectionMatrix * mv;
    vUv = uv; vA = aA; vDist = -mv.z;
    vec3 vd = normalize(aP.xyz - cameraPosition);
    vGlow = pow(max(dot(vd, uSunDir), 0.0), 3.0);
  }
`,rs=`
  precision highp float;
  varying vec2 vUv; varying vec4 vA; varying float vGlow; varying float vDist;
  uniform vec3 uSunC, uDustC, uFogC; uniform float uFogD;
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float age = vA.x, kind = vA.w;
    vec3 col; float a;
    if (kind > 0.5) {              // gravel fleck: a crisp little glint
      a = smoothstep(1.0, 0.55, r) * (1.0 - age * age);
      col = mix(vec3(0.30, 0.22, 0.15), uSunC * 1.6, 0.35 + vGlow * 0.65);
    } else {                        // dust puff
      float n = vn(p * 2.6 + vA.z * 31.0) * 0.55 + vn(p * 5.5 - vA.z * 17.0) * 0.45;
      float shape = smoothstep(1.0, 0.15, r + (n - 0.5) * 0.7);
      a = shape * (1.0 - age) * (1.0 - age) * smoothstep(0.0, 0.07, age) * 0.5;
      col = mix(uDustC, uSunC * 1.25, vGlow * 0.85);
      col *= 0.8 + 0.4 * n;
    }
    float fog = 1.0 - exp(-uFogD * uFogD * vDist * vDist);
    col = mix(col, uFogC, fog * 0.7);
    gl_FragColor = vec4(col, a);
  }
`,ls=`
  varying vec3 vN; varying vec3 vV; varying float vT;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vT = clamp(position.z / 36.0, 0.0, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`,cs=`
  precision highp float;
  varying vec3 vN; varying vec3 vV; varying float vT;
  uniform float uI;
  void main() {
    float f = pow(abs(dot(normalize(vN), normalize(vV))), 2.2);
    float a = f * pow(1.0 - vT, 1.6) * smoothstep(0.0, 0.04, vT) * 0.16 * uI;
    gl_FragColor = vec4(vec3(1.0, 0.86, 0.66) * a, a);
  }
`,yo=new WeakMap;function us(r){let e=yo.get(r);return e||(e=hs(r),yo.set(r,e)),e.refs++,e}function hs(r){const e=new Je,t=new Vt(50,1.6,.12,2600),n=new Vt(50,1.6,.12,2600),s=new mt(832,520,{type:gt,minFilter:ht,magFilter:ht,depthBuffer:!0,generateMipmaps:!1});s.texture.colorSpace=oo;const o=new re(-.34,.115,-.93).normalize(),i={top:new U(.01,.026,.062),mid:new U(.045,.085,.14),hor:new U(.62,.27,.12),ground:new U(.1,.06,.045),sun:new U(1,.58,.3),fog:new U(.25,.145,.095)};e.fog=new sa(i.fog,.0036);const a=new de({vertexShader:ss,fragmentShader:is,side:ia,depthWrite:!1,fog:!1,uniforms:{uTop:{value:i.top},uMid:{value:i.mid},uHor:{value:i.hor.clone()},uGround:{value:i.ground},uSun:{value:i.sun.clone()},uSunDir:{value:o}}}),l=new ye(new wo(1e3,32,16),a);l.frustumCulled=!1,l.renderOrder=-10,e.add(l);const f=new st,c=(v,k,I,te,ee)=>{const J=[],ae=[],fe=[],ve=new U(ee),pe=new U(i.fog).multiplyScalar(1.15);for(let _e=0;_e<=120;_e++){const ue=_e/120*Math.PI*2,R=k+I*(Math.sin(ue*5+te)*.5+Math.sin(ue*11+te*2.3)*.3+Math.sin(ue*23+te*4.1)*.2+.6);if(J.push(Math.cos(ue)*v,-20,Math.sin(ue)*v,Math.cos(ue)*v,R,Math.sin(ue)*v),ae.push(pe.r,pe.g,pe.b,ve.r,ve.g,ve.b),_e<120){const X=_e*2;fe.push(X,X+1,X+2,X+1,X+3,X+2)}}const he=new Ie;he.setAttribute("position",new Pe(J,3)),he.setAttribute("color",new Pe(ae,3)),he.setIndex(fe);const Ae=new ye(he,new Ke({vertexColors:!0,side:it,fog:!1}));return Ae.frustumCulled=!1,Ae};f.add(c(820,30,70,1.7,2761769),c(640,18,48,4.2,1776157)),e.add(f);const m=new Ia(16757370,5);m.position.copy(o).multiplyScalar(200),e.add(m);const x=new na(8232134,6964784,2.6);e.add(x);let p=null;const h=()=>{if(p)return;const v=new Je,k=new ye(new wo(50,32,16),a);v.add(k);const I=new ye(new He(40,5),new Ke({color:new U(2.4,1.6,1.1),side:it}));I.position.set(-14,9,-26),I.lookAt(0,0,0),v.add(I);const te=new ca(r);p=te.fromScene(v,.02,.1,100).texture,te.dispose(),e.environment=p,e.environmentIntensity=.9},M=Ut(512,512,(v,k,I)=>{v.fillStyle="rgb(104,88,62)",v.fillRect(0,0,k,I);for(let te=0;te<2600;te++){const ee=Math.random()*k,oe=Math.random()*I,J=2+Math.random()*16,ae=60+Math.random()*60;v.fillStyle=`rgba(${ae+20},${ae+12},${ae-4},${.06+Math.random()*.1})`;for(const fe of[0,-k,k])for(const ve of[0,-I,I])v.beginPath(),v.arc(ee+fe,oe+ve,J,0,7),v.fill()}for(let te=0;te<1800;te++){const ee=Math.random()*k,oe=Math.random()*I;v.strokeStyle=`rgba(${70+Math.random()*40},${64+Math.random()*30},30,${.18+Math.random()*.2})`,v.lineWidth=1,v.beginPath(),v.moveTo(ee,oe),v.lineTo(ee+(Math.random()-.5)*6,oe-4-Math.random()*8),v.stroke()}},{repeat:!0,renderer:r,aniso:8});M.repeat.set(70,70);const H=new ye(new He(1700,1700),new tt({map:M,bumpMap:M,bumpScale:2.2,roughness:1,metalness:0}));H.rotation.x=-Math.PI/2,H.position.set(0,0,-520),e.add(H);const W=Ut(256,512,(v,k,I)=>{v.fillStyle="rgb(168,134,98)",v.fillRect(0,0,k,I);for(let J=0;J<5200;J++){const ae=Math.random()*k,fe=Math.random()*I,ve=Math.random();v.fillStyle=ve>.5?`rgba(190,160,120,${.12+Math.random()*.2})`:`rgba(60,42,28,${.12+Math.random()*.22})`;const pe=1+Math.random()*3;for(const he of[0,-I,I])v.fillRect(ae,fe+he,pe,pe*(1+Math.random()*2))}for(const J of[.31,.69]){const ae=v.createLinearGradient((J-.1)*k,0,(J+.1)*k,0);ae.addColorStop(0,"rgba(40,28,20,0)"),ae.addColorStop(.5,"rgba(40,28,20,.55)"),ae.addColorStop(1,"rgba(40,28,20,0)"),v.fillStyle=ae,v.fillRect((J-.1)*k,0,.2*k,I)}const te=v.createLinearGradient(.4*k,0,.6*k,0);te.addColorStop(0,"rgba(200,170,130,0)"),te.addColorStop(.5,"rgba(200,170,130,.2)"),te.addColorStop(1,"rgba(200,170,130,0)"),v.fillStyle=te,v.fillRect(.4*k,0,.2*k,I);const ee=v.getImageData(0,0,k,I),oe=ee.data;for(let J=0;J<I;J++)for(let ae=0;ae<k;ae++){const fe=ae/k,ve=Math.min(fe,1-fe),pe=Math.min(1,ve/.16);oe[(J*k+ae)*4+3]=Math.round(255*pe*pe*(3-2*pe)*.97)}v.putImageData(ee,0,0)},{repeat:!0,renderer:r,aniso:8});W.wrapS=Ea;{const v=[],k=[],I=[],J=Math.round(504);for(let ve=0;ve<=J;ve++){const pe=-160+ve*2.5,he=xo(pe),Ae=Math.hypot(he,1),_e=1/Ae,ue=he/Ae,R=Lt(pe),X=-pe,be=No+.5;if(v.push(R-_e*be,.015,X-ue*be,R+_e*be,.015,X+ue*be),k.push(0,pe/12,1,pe/12),ve<J){const Re=ve*2;I.push(Re,Re+1,Re+2,Re+1,Re+3,Re+2)}}const ae=new Ie;ae.setAttribute("position",new Pe(v,3)),ae.setAttribute("uv",new Pe(k,2)),ae.setIndex(I),ae.computeVertexNormals();const fe=new ye(ae,new tt({map:W,bumpMap:W,bumpScale:3,roughness:.95,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));fe.renderOrder=-2,e.add(fe)}{const v=[];[[2.3,4.2,2.6],[1.8,3.6,4.7],[1.25,3.2,6.6]].forEach(([R,X,be])=>{const Re=new Lo(R,X,8,1);Re.translate(0,be,0),v.push(Re)});const k=new ut(.16,.22,2,5);k.translate(0,1,0),v.push(k);const I=os(v),te=[];for(let R=-60;R<1080;R+=4.6)for(const X of[-1,1]){const be=Math.round(R*10+X*3),Re=1+Math.floor(Te(be)*2.2);for(let Xe=0;Xe<Re;Xe++){const wt=8.5+Math.pow(Te(be+Xe*13+1),1.6)*110;te.push([Lt(R)+X*wt,-R+(Te(be+Xe*7+3)-.5)*6,.8+Te(be+Xe*5+9)*1,Te(be+Xe*3+5)])}}const ee=new St(I,new tt({color:16777215,roughness:1}),te.length),oe=new Tt,J=new Gt,ae=new re,fe=new U;te.forEach((R,X)=>{J.setFromAxisAngle(Vo,R[3]*6.28),ae.set(R[2]*(.8+R[3]*.35),R[2],R[2]*(.8+R[3]*.35)),oe.compose(new re(R[0],0,R[1]),J,ae),ee.setMatrixAt(X,oe),fe.setRGB(.05+R[3]*.05,.085+R[3]*.06,.07+R[3]*.03),ee.setColorAt(X,fe)}),ee.frustumCulled=!1,e.add(ee);const ve=new Ht(.55,1);ve.translate(0,.28,0);const pe=[];for(let R=-40;R<1070;R+=3.4)for(const X of[-1,1]){const be=Math.round(R*7+X*11);Te(be)>.8||pe.push([Lt(R)+X*(8.2+Te(be+1)*8),-R+Te(be+2)*3,.6+Te(be+3)*1.2,Te(be+4)])}const he=new St(ve,new tt({color:16777215,roughness:1,flatShading:!0}),pe.length);pe.forEach((R,X)=>{ae.set(R[2]*1.4,R[2]*.8,R[2]*1.2),oe.compose(new re(R[0],0,R[1]),J.setFromAxisAngle(Vo,R[3]*6.28),ae),he.setMatrixAt(X,oe),fe.setRGB(.12+R[3]*.08,.1+R[3]*.06,.05+R[3]*.03),he.setColorAt(X,fe)}),he.frustumCulled=!1,e.add(he);const Ae=new ut(.035,.045,1.25,6);Ae.translate(0,.62,0);const _e=[];for(let R=-40;R<1070;R+=11)for(const X of[-1,1])_e.push([Lt(R+0)+X*(No+.9)+xo(R)*-0,-R,X]);const ue=new St(Ae,new tt({color:16777215,roughness:.6,emissive:3349e3}),_e.length);_e.forEach((R,X)=>{oe.compose(new re(R[0],0,R[1]),new Gt,new re(1,1,1)),ue.setMatrixAt(X,oe),fe.setRGB((X%2,.9),X%2?.55:.86,X%2?.2:.78),ue.setColorAt(X,fe)}),ue.frustumCulled=!1,e.add(ue)}const w=new st,C=new st;w.add(C),e.add(w);const z=new Ot({color:1382171,metalness:.6,roughness:.32,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.5}),F=new Ot({color:2078378,metalness:.2,roughness:.45,clearcoat:.6,emissive:0}),S=new Ot({color:131845,metalness:.2,roughness:.06,clearcoat:1,envMapIntensity:2.2}),T=new tt({color:460810,roughness:.7,metalness:.2}),b=new tt({color:855569,roughness:.45,metalness:.5}),G=new tt({color:657931,roughness:.95,metalness:0}),Q=new tt({color:12172482,roughness:.28,metalness:.95}),se=new Ke({color:new U(2.6,2.3,1.8)}),N=new Ke({color:new U(3.2,.12,.06)}),u=(v,k,I=0,te=0,ee=0,oe=C)=>{const J=new ye(v,k);return J.position.set(I,te,ee),oe.add(J),J},g=It([[-2,.36],[-2.03,.93],[-1.5,1],[1.1,.97],[1.98,.8],[2.09,.58],[2.05,.36]],1.8,{t:.14,s:.12},-.12);u(g,z);const A=It([[-2,.36],[-2.03,.93],[-1.5,1],[1.1,.97],[1.98,.8],[2.09,.58],[2.05,.36]],.52,{t:.1,s:.1},-.1);u(A,F).scale.set(1,1.012,1.004);const _=It([[-1.62,.99],[-.95,1.36],[.5,1.36],[1.1,.97]],1.34,{t:.07,s:.06},-.06);u(_,S);const y=It([[-1,1.34],[.55,1.34],[.5,1.425],[-.95,1.425]],1.34,{t:.06,s:.04},-.04);u(y,z);const B=It([[-1,1.34],[.55,1.34],[.5,1.425],[-.95,1.425]],.42,{t:.04,s:.03},-.03);u(B,F).scale.set(1,1.02,1.006);for(const v of[-1,1])u(new Ge(.07,.42,.08),z,v*.68,1.17,-.34),u(new Ge(.04,.05,3.5),F,v*.905,.5,0),u(new Ge(.035,.04,3.3),T,v*.9,.33,0);u(new Ge(.34,.12,.42),T,0,1.46,0),u(new Ge(.5,.012,.38),T,0,.985,1.55),u(new Ge(1.96,.045,.45),b,0,.275,2.1),u(new Ge(1.7,.035,.42),b,0,1.36,-2);for(const v of[-1,1])u(new Ge(.03,.3,.46),b,v*.86,1.28,-2),u(new Ge(.05,.34,.05),b,v*.5,1.16,-1.92);const P=new Uo(.095,20),q=[];for(const v of[-.62,-.31,.31,.62])u(P,se,v,.6,2.105),u(new La(.095,.125,20),T,v,.6,2.103),q.push([v,.6,2.12]);for(const v of[-1,1])u(new He(.34,.07),se,v*.62,.76,2.07).rotation.y=0,u(new He(.56,.07),N,v*.58,.86,-2.045).rotation.y=Math.PI;const j=Ut(128,128,()=>{},{}),Z=new tt({map:j,roughness:.6});for(const v of[-1,1]){const k=u(new Uo(.27,32),Z,v*.907,.68,.2);k.rotation.y=v*Math.PI/2}const ce=(v,k)=>{const I=j.image.getContext("2d");I.clearRect(0,0,128,128),I.fillStyle="#eef0f2",I.beginPath(),I.arc(64,64,62,0,7),I.fill(),I.fillStyle=k,I.font='800 78px "Chakra Petch", Arial, sans-serif',I.textAlign="center",I.textBaseline="middle",I.fillText(String(v),64,70),j.needsUpdate=!0},Me=[],E=new ut(.37,.37,.27,32);E.rotateZ(Math.PI/2);const O=new ut(.245,.245,.285,28);O.rotateZ(Math.PI/2);const Y=new Ge(.295,.46,.05),L=new ut(.05,.05,.3,8);L.rotateZ(Math.PI/2);const le=[[-.87,1.3,!0],[.87,1.3,!0],[-.87,-1.22,!1],[.87,-1.22,!1]];for(const[v,k,I]of le){const te=new st;te.position.set(v,.37,k),C.add(te);const ee=new st;te.add(ee),u(E,G,0,0,0,ee),u(O,T,0,0,0,ee);for(let J=0;J<3;J++){const ae=u(Y,Q,0,0,0,ee);ae.rotation.x=J*Math.PI/3}u(L,Q,0,0,0,ee);const oe=u(new To(.45,.05,6,24,Math.PI),T,Math.sign(v)*.9,.37,k,C);oe.rotation.y=Math.PI/2,Me.push({pivot:te,spin:ee,front:I})}const me=new ye(new He(3.2,5.6),new Ke({map:Ut(128,256,(v,k,I)=>{const te=v.createRadialGradient(k/2,I/2,4,k/2,I/2,I/2);te.addColorStop(0,"rgba(0,0,0,.75)"),te.addColorStop(.55,"rgba(0,0,0,.42)"),te.addColorStop(1,"rgba(0,0,0,0)"),v.fillStyle=te,v.save(),v.translate(k/2,I/2),v.scale(.5,1),v.translate(-k/2,-I/2),v.fillRect(-k,0,k*3,I),v.restore()},{srgb:!1}),transparent:!0,depthWrite:!1}));me.rotation.x=-Math.PI/2,me.position.y=.03,me.renderOrder=-1,w.add(me);for(const v of[-1,1]){const k=new Ua(16769720,90,80,.4,.9,1.6);k.position.set(v*.62,.76,2.35),k.target.position.set(v*1.6,.2,26),C.add(k),C.add(k.target)}const Le=new Lo(3.3,36,24,1,!0);Le.translate(0,-18,0),Le.rotateX(-Math.PI/2);const $=new de({vertexShader:ls,fragmentShader:cs,transparent:!0,depthWrite:!1,blending:Ce,side:it,uniforms:{uI:{value:1}},fog:!1});[-1,1].map(v=>{const k=u(Le,$,v*.62,.76,2.08);return k.rotation.y=v*-.03,k.renderOrder=5,k});const K=as(),ne=(v,k)=>{const I=new Ba(new Oa({map:K,color:v,blending:Ce,depthWrite:!1,transparent:!0,fog:!1}));return I.scale.set(k,k,1),I.renderOrder=6,C.add(I),I},Se=[{s:ne(new U(1.6,1.3,.95),1.5),p:[-.62,.76,2.2],dir:1,big:1},{s:ne(new U(1.6,1.3,.95),1.5),p:[.62,.76,2.2],dir:1,big:1},...q.map(v=>({s:ne(new U(1.2,1,.75),.9),p:v,dir:1,big:.8})),{s:ne(new U(1.5,.12,.05),1.4),p:[-.58,.86,-2.15],dir:-1,big:1},{s:ne(new U(1.5,.12,.05),1.4),p:[.58,.86,-2.15],dir:-1,big:1}];Se.forEach(v=>v.s.position.set(...v.p));const ie=900,ge=new $t;{const v=new He(1,1);ge.index=v.index,ge.setAttribute("position",v.attributes.position),ge.setAttribute("uv",v.attributes.uv)}const ze=new Ue(new Float32Array(ie*4),4);ze.setUsage(Wo);const We=new Ue(new Float32Array(ie*4),4);We.setUsage(Wo),ge.setAttribute("aP",ze),ge.setAttribute("aA",We),ge.instanceCount=0;const $e=new de({vertexShader:ns,fragmentShader:rs,transparent:!0,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:o},uSunC:{value:new U(1,.62,.36)},uDustC:{value:new U(.2,.15,.115)},uFogC:{value:i.fog.clone()},uFogD:{value:.0036}}}),Ye=new ye(ge,$e);Ye.frustumCulled=!1,Ye.renderOrder=4,e.add(Ye);const et={},Fe=[[-.87,-1.22,52,0],[.87,-1.22,52,0],[-.87,1.3,16,0],[.87,1.3,16,0],[-.87,-1.22,36,1],[.87,-1.22,36,1]];function Qt(v){let k=0;for(let I=0;I<Fe.length&&k<ie-1;I++){const[te,ee,oe,J]=Fe[I],fe=Math.ceil((v-(J?1.1:3.6))*oe),ve=Math.floor(v*oe);for(let pe=fe;pe<=ve&&k<ie;pe++){const he=pe*1.37+I*911.3,Ae=J?.6+Te(he+1)*.5:2.2+Te(he+1)*1.4,_e=pe/oe+Te(he+2)*.01,ue=v-_e;if(ue<0||ue>Ae)continue;const R=Kt(_e,et),X=(Te(he+3)-.5)*.3,be=(Te(he+4)-.5)*.4,Re=R.x+R.rx*(te+X)+R.fx*(ee+be),Xe=R.z+R.rz*(te+X)+R.fz*(ee+be),wt=Math.sign(te)||1;let xt,vt,yt,ao;if(J){const so=3+Te(he+5)*9,dt=2.2+Te(he+6)*3.6,Dt=(Te(he+7)-.3)*6*wt;xt=Re-R.fx*so*ue+R.rx*Dt*ue,yt=Xe-R.fz*so*ue+R.rz*Dt*ue,vt=.1+dt*ue-4.9*ue*ue,vt<.03&&(vt=.03),ao=.05+Te(he+8)*.06}else{const dt=(1-Math.exp(-1.25*ue))/1.25,Dt=3+Math.pow(Te(he+5),2)*11,Ma=1.2+Te(he+6)*2.6,Eo=(Te(he+7)-.4)*5*wt;xt=Re-R.fx*Dt*dt+R.rx*Eo*dt+.9*ue,yt=Xe-R.fz*Dt*dt+R.rz*Eo*dt-.3*ue,vt=.12+Ma*dt*.7+.18*ue;const ba=I<2?1:.55;ao=(.7+Te(he+8)*.7+Math.sqrt(ue)*2.6)*ba}const nt=k*4;ze.array[nt]=xt,ze.array[nt+1]=vt,ze.array[nt+2]=yt,ze.array[nt+3]=ao,We.array[nt]=ue/Ae,We.array[nt+1]=Te(he+9)*6.28+ue*(Te(he+10)-.5)*.8,We.array[nt+2]=Te(he+11),We.array[nt+3]=J,k++}}ge.instanceCount=k,ze.needsUpdate=!0,We.needsUpdate=!0}const Fo={},ma={},qe=(v,k,I=1)=>(Math.sin(v*1.7*I)+.6*Math.sin(v*2.9*I+1.3)+.3*Math.sin(v*5.3*I+.4))*k,Ve=(v,k,I)=>new re(v,k,I);function ko(v,k){const I=Math.min(4,Math.floor(v/Rt)),te=v-I*Rt,ee=te/Rt,oe=Kt(v,Fo),J=Ve(oe.x,0,oe.z),ae=Ve(oe.fx,0,oe.fz),fe=Ve(oe.rx,0,oe.rz);let ve,pe,he,Ae=0,_e=0,ue=.2;if(I===0){const R=ke(11,4.7,Xt(ee)),X=ke(-1.9,1.1,Yt(ee)),be=ke(.32,.62,Yt(ee));ve=J.clone().addScaledVector(ae,R).addScaledVector(fe,X).add(Ve(0,be,0)),pe=J.clone().addScaledVector(ae,.3).add(Ve(0,.56+.05*ee,0)),he=ke(60,47,Xt(ee)),Ae=.045-.05*ee+qe(v,.004),ve.y+=qe(v,.012,3),ve.x+=qe(v,.012,2.3),_e=.05,ue=.2}else if(I===1){const R=I*Rt+2.35,X=Kt(R,ma);ve=Ve(X.x-X.rx*6.2,.52,X.z-X.rz*6.2),pe=J.clone().add(Ve(0,.62,0)).addScaledVector(ae,.2),he=19+36*Math.exp(-Math.pow((te-2.35)/.95,2)),Ae=0+qe(v,.002),ue=.16}else if(I===2){const R=Yt(ee),X=ke(3.4,0,R),be=ke(1.3,-1.25,R),Re=ke(2.8,2.15,R);ve=J.clone().addScaledVector(fe,-Re).addScaledVector(ae,X).add(Ve(0,ke(.34,.5,R),0)),pe=J.clone().addScaledVector(fe,-.9).addScaledVector(ae,be).add(Ve(0,.4,0)),he=ke(40,34,R),Ae=-.03+.05*ee+qe(v,.004),ve.y+=qe(v,.01,3.1),ve.x+=qe(v,.01,2.1),_e=0,ue=.2}else if(I===3){const R=Xt(ee);ve=J.clone().add(Ve(0,ke(32,21,R),0)).addScaledVector(fe,ke(24,-11,R)).addScaledVector(ae,ke(-44,-10,R)),pe=J.clone().addScaledVector(ae,ke(10,14,R)).add(Ve(0,0,0)),he=ke(44,38,R),Ae=ke(.07,-.05,R)+qe(v,.003),ve.x+=qe(v,.05,1.3),_e=.012,ue=.25}else{const R=Xt(ee);ve=J.clone().addScaledVector(ae,-ke(8.4,5.7,R)).addScaledVector(fe,ke(1.3,-.9,R)).add(Ve(0,ke(2.1,1.12,R),0)),pe=J.clone().addScaledVector(ae,3.8).add(Ve(0,.95,0)),he=ke(54,44,R),Ae=ke(-.03,.04,R)+qe(v,.004),ve.y+=qe(v,.012,3.4),ve.x+=qe(v,.012,2.6),_e=.045,ue=.22}return ve.y=Math.max(ve.y,.16),k.pos=ve,k.tgt=pe,k.fov=he,k.roll=Ae,k.zoom=_e,k.sharp=ue,k.k=I,k.lt=te,k}function Do(v,k,I){v.position.copy(k.pos),v.fov=k.fov,v.aspect=I,v.up.set(Math.sin(k.roll),Math.cos(k.roll),0),v.lookAt(k.tgt),v.updateProjectionMatrix(),v.updateMatrixWorld(!0)}let Ro="";function ga(v,k,I){const te=`${v}|${k}|${I}`;if(te===Ro)return;Ro=te;const ee=new U(v);F.color.copy(ee).multiplyScalar(.92),ce(k,"#"+new U(v).getHexString());const oe=I%7/7;m.intensity=4.6+oe*.9;const J=new re(-.34+(oe-.5)*.16,.13+oe*.08,-.93).normalize();o.copy(J),m.position.copy(J).multiplyScalar(200);const ae={};ee.getHSL(ae),a.uniforms.uMid.value.copy(i.mid).lerp(new U().setHSL(ae.h,.5,.06),.35),p&&(e.environmentIntensity=.9)}const ft=new re,wa={},xa={},Qe={rt:s,k:0,lt:0,flash:0,blur:new we,zoom:0,sharp:.2,sun:new re(.5,.5,0)};function ya(v,k,I,te){const ee=(v%no+no)%no;(s.width!==I||s.height!==te)&&s.setSize(I,te),h();const oe=ko(ee,wa),J=Math.max(oe.k*Rt,ee-1/40),ae=ko(J,xa);Do(n,ae,k),Do(t,oe,k);const fe=Kt(ee,Fo);w.position.set(fe.x,0,fe.z),w.rotation.set(0,fe.yaw,0),C.rotation.set(fe.pitch,0,fe.roll),C.position.y=.012*Math.sin(ee*11.3);const ve=fe.dist,pe=-ve/.37;for(const X of Me)X.spin.rotation.x=pe,X.pivot.rotation.y=X.front?fe.steer:0;for(const X of Se){ft.set(X.p[0],X.p[1],X.p[2]).applyMatrix4(C.matrixWorld);const be=t.position.x-fe.x,Re=t.position.z-fe.z,Xe=Math.hypot(be,Re)||1,wt=(be*fe.fx+Re*fe.fz)/Xe*X.dir,xt=Math.pow(Math.max(wt,0),1.5);X.s.material.opacity=Math.min(1,xt*.8);const vt=t.position.distanceTo(ft),yt=(X.big>.9?.7:.4)*(.7+Math.min(vt,30)*.02)*(.5+xt*.7);X.s.scale.set(yt,yt,1)}C.updateMatrixWorld(!0),$.uniforms.uI.value=1,l.position.copy(t.position),f.position.set(t.position.x,0,t.position.z),Qt(ee),r.setRenderTarget(s),r.render(e,t),r.setRenderTarget(null),ft.copy(oe.tgt).sub(oe.pos).normalize().multiplyScalar(60).add(oe.pos);const he=ft.clone().project(t),Ae=ft.clone().project(n);Qe.blur.set((he.x-Ae.x)*.25,(he.y-Ae.y)*.25),Qe.blur.x=Math.max(-.09,Math.min(.09,Qe.blur.x)),Qe.blur.y=Math.max(-.09,Math.min(.09,Qe.blur.y)),Qe.zoom=oe.zoom,Qe.sharp=oe.sharp,Qe.k=oe.k,Qe.lt=oe.lt,ft.copy(o).multiplyScalar(1e3).add(t.position);const _e=ft.project(t),ue=new re;t.getWorldDirection(ue);const R=Yt(ue.dot(o)*4);return Qe.sun.set(_e.x*.5+.5,_e.y*.5+.5,R),Qe.flash=.55*Math.exp(-oe.lt*12),Qe}const Io={refs:0,rt:s,render:ya,setLook:ga,bakeEnv:h,prep:h,scene:e,cam:t,palette:i,warm(){h(),r.compile(e,t)},release(){--Io.refs>0||(yo.delete(r),s.dispose(),p==null||p.dispose(),e.traverse(v=>{var I,te;(te=(I=v.geometry)==null?void 0:I.dispose)==null||te.call(I);const k=v.material;(Array.isArray(k)?k:k?[k]:[]).forEach(ee=>{var oe,J,ae;(J=(oe=ee.map)==null?void 0:oe.dispose)==null||J.call(oe),(ae=ee.dispose)==null||ae.call(ee)})}))}};return Io}const ro=25,Wt=5,fa=r=>Math.max(0,Math.min(1,r)),Ze=r=>(r=fa(r),r*r*(3-2*r)),Ne=r=>(r=fa(r),r<.5?2*r*r:1-Math.pow(-2*r+2,2)/2),D=(r,e,t)=>r+(e-r)*t,Ee=(r,e,t=1)=>(Math.sin(r*1.7*t)+.6*Math.sin(r*2.9*t+1.3)+.3*Math.sin(r*5.3*t+.4))*e,V=(r,e,t)=>new re(r,e,t);function Pt(r){let e=r>>>0||1;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function zt(r,e){const t=new Vt(50,1.6,.1,2600),n=new Vt(50,1.6,.1,2600),s=new mt(832,520,{type:gt,minFilter:ht,magFilter:ht,depthBuffer:!0,generateMipmaps:!1});s.texture.colorSpace=oo;const o={rt:s,k:0,lt:0,flash:0,blur:new we,zoom:0,sharp:.2,sun:new re(.5,.5,0)},i={},a={},l=new re,f=new re,c=(x,p,h)=>{x.position.copy(p.pos),x.fov=p.fov,x.aspect=h,x.up.set(Math.sin(p.roll||0),Math.cos(p.roll||0),0),x.lookAt(p.tgt),x.updateProjectionMatrix(),x.updateMatrixWorld(!0)};function m(x,p,h,M,H,W,w){const C=(h%ro+ro)%ro;(s.width!==H||s.height!==W)&&s.setSize(H,W);const z=x(C,i),F=x(Math.max(z.k*Wt,C-1/40),a);c(n,F,M),c(t,z,M),p(C,t,z),r.setRenderTarget(s),r.render(e,t),r.setRenderTarget(null),l.copy(z.tgt).sub(z.pos).normalize().multiplyScalar(60).add(z.pos);const S=l.clone().project(t),T=l.clone().project(n);if(o.blur.set(Math.max(-.09,Math.min(.09,(S.x-T.x)*.25)),Math.max(-.09,Math.min(.09,(S.y-T.y)*.25))),o.zoom=z.zoom||0,o.sharp=z.sharp??.2,o.k=z.k,o.lt=z.lt,w){l.copy(w).multiplyScalar(1e3).add(t.position);const b=l.project(t);t.getWorldDirection(f),o.sun.set(b.x*.5+.5,b.y*.5+.5,Ze(f.dot(w)*4))}else o.sun.set(.5,.5,0);return o.flash=.5*Math.exp(-z.lt*12),o}return{cam:t,rt:s,state:o,frame:m}}function Ft(r){const e=Math.min(4,Math.floor(r/Wt));return{k:e,lt:r-e*Wt,u:(r-e*Wt)/Wt}}function kt(r,e){return t=>{let n=r.get(t);return n||(n=e(t),n.refs=0,r.set(t,n)),n.refs++,n.release=()=>{var s;--n.refs>0||(r.delete(t),n.rt.dispose(),(s=n.scene)==null||s.traverse(o=>{var a,l;(l=(a=o.geometry)==null?void 0:a.dispose)==null||l.call(a);const i=o.material;(Array.isArray(i)?i:i?[i]:[]).forEach(f=>{var c;return(c=f.dispose)==null?void 0:c.call(f)})}))},n}}const fs=`
  attribute vec3 aCol; attribute float aGlow;
  varying vec3 vCol; varying float vGlow; varying vec3 vL; varying vec3 vN; varying float vDist; varying vec3 vW;
  void main() {
    mat4 m = modelMatrix * instanceMatrix;
    vec4 wp = m * vec4(position, 1.0);
    vCol = aCol; vGlow = aGlow; vL = position; vW = wp.xyz;
    vN = normalize(mat3(m) * normal / vec3(length(m[0].xyz), length(m[1].xyz), length(m[2].xyz)) * 1.0);
    vec4 mv = viewMatrix * wp; vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,vs=`
  precision highp float;
  varying vec3 vCol; varying float vGlow; varying vec3 vL; varying vec3 vN; varying float vDist; varying vec3 vW;
  uniform vec3 uFog, uEdge; uniform float uFogD, uTime;
  void main() {
    vec3 n = normalize(vN);
    float diff = 0.3 + 0.7 * max(dot(n, normalize(vec3(-0.35, 0.8, 0.5))), 0.0);
    vec3 a = abs(vL);
    float e = step(0.455, a.x) + step(0.455, a.y) + step(0.455, a.z);
    float edge = step(1.5, e);
    float pulse = 0.65 + 0.35 * sin(uTime * 1.6 + vW.x * 0.35 + vW.z * 0.21);
    vec3 col = vCol * diff + uEdge * edge * vGlow * pulse * 1.6;
    float fog = 1.0 - exp(-uFogD * uFogD * vDist * vDist);
    gl_FragColor = vec4(mix(col, uFog, clamp(fog, 0.0, 1.0)), 1.0);
  }
`;function ds(r,e,t){const n=new Ge(1,1,1),s=new Float32Array(r*3),o=new Float32Array(r);n.setAttribute("aCol",new Ue(s,3)),n.setAttribute("aGlow",new Ue(o,1));const i=new de({vertexShader:fs,fragmentShader:vs,uniforms:{uFog:{value:e},uEdge:{value:new U(1,.7,.3)},uFogD:{value:t},uTime:{value:0}}}),a=new St(n,i,r);a.frustumCulled=!1;const l=new Tt,f=new Gt,c=new re,m=new re;let x=0;return{mesh:a,mat:i,get n(){return x},add(p,h,M,H,W,w,C,z,F,S=0){return l.compose(c.set(p,h,M),f,m.set(H,W,w)),a.setMatrixAt(x,l),s[x*3]=C,s[x*3+1]=z,s[x*3+2]=F,o[x]=S,x++},move(p,h,M,H,W,w,C){l.compose(c.set(h,M,H),f,m.set(W,w,C)),a.setMatrixAt(p,l),a.instanceMatrix.needsUpdate=!0},done(){a.count=x}}}const ps=`
  attribute float aS; attribute float aHub;
  varying vec3 vN; varying vec3 vV; varying float vHub; varying float vWave; varying float vDist;
  uniform vec3 uWaveC; uniform float uWaveR;
  void main() {
    mat4 m = modelMatrix * instanceMatrix;
    vec3 ctr = (m * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    vec4 wp = m * vec4(position, 1.0);
    vN = normalize(mat3(m) * normal);
    vec4 mv = viewMatrix * wp;
    vV = normalize(-mv.xyz);
    vN = normalize((viewMatrix * vec4(vN, 0.0)).xyz);
    vHub = aHub;
    vWave = exp(-pow((length(ctr - uWaveC) - uWaveR) * 0.16, 2.0));
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,ms=`
  precision highp float;
  varying vec3 vN; varying vec3 vV; varying float vHub; varying float vWave; varying float vDist;
  uniform vec3 uC1, uC2, uFog; uniform float uFogD;
  void main() {
    float f = 1.0 - max(dot(normalize(vN), normalize(vV)), 0.0);
    vec3 base = mix(uC1, uC2, vHub);
    vec3 col = base * (0.28 + 0.5 * pow(f, 1.6)) + base * pow(f, 3.0) * (0.8 + vWave * 3.0) + base * vWave * (0.9 + vHub * 1.6);
    col += vec3(1.0) * vHub * pow(1.0 - f, 6.0) * 0.5;
    float fog = 1.0 - exp(-uFogD * uFogD * vDist * vDist);
    gl_FragColor = vec4(mix(col, uFog, fog), 1.0);
  }
`,gs=`
  attribute float aT; attribute float aPh;
  varying float vT; varying float vPh; varying float vWave; varying float vDist;
  uniform vec3 uWaveC; uniform float uWaveR;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vec4 mv = viewMatrix * wp;
    vT = aT; vPh = aPh; vDist = -mv.z;
    vWave = exp(-pow((length(wp.xyz - uWaveC) - uWaveR) * 0.16, 2.0));
    gl_Position = projectionMatrix * mv;
  }
`,ws=`
  precision highp float;
  varying float vT; varying float vPh; varying float vWave; varying float vDist;
  uniform vec3 uC1, uC2; uniform float uTime, uFogD;
  void main() {
    float ph = fract(uTime * 0.3 + vPh);
    float pulse = exp(-pow((ph - vT) * 10.0, 2.0)) * 1.7;
    vec3 col = uC1 * (0.3 + vWave * 1.4) + uC2 * (pulse + vWave * 0.5);
    float fade = exp(-uFogD * uFogD * vDist * vDist * 0.8);
    gl_FragColor = vec4(col * fade, 1.0);
  }
`,xs=`
  attribute float aSz; varying float vA;
  uniform float uScale, uTime;
  void main() {
    vec3 p = position + vec3(sin(uTime * 0.2 + aSz * 40.0), cos(uTime * 0.17 + aSz * 23.0), sin(uTime * 0.13 + aSz * 11.0)) * 0.8;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float d = max(-mv.z, 0.1);
    gl_PointSize = clamp(aSz * uScale / d, 1.0, 26.0);
    vA = clamp(1.4 - d * 0.012, 0.0, 1.0) * (0.35 + aSz * 0.35);
  }
`,ys=`
  precision highp float; varying float vA; uniform vec3 uC;
  void main() { vec2 p = gl_PointCoord * 2.0 - 1.0; float r = dot(p, p); float a = smoothstep(1.0, 0.0, r); gl_FragColor = vec4(uC * a * vA * 1.3, 1.0); }
`,Ms=new WeakMap,bs=kt(Ms,r=>{const e=new Je,t=new U(.006,.012,.02);e.background=t;const n=zt(r,e),s=Pt(77123),o=[];for(let d=0;d<7;d++){const _=d/7*Math.PI*2+s()*.5,y=22+s()*20;o.push(V(Math.cos(_)*y,(s()-.5)*22,Math.sin(_)*y))}const i=[],a=()=>(s()+s()+s()-1.5)*2;o.forEach((d,_)=>{for(let y=0;y<38;y++){const B=y===0;i.push({p:B?d.clone():d.clone().add(V(a()*7,a()*5.5,a()*7)),hub:B,ci:_,s:B?1.5:.28+s()*.42})}});for(let d=0;d<46;d++)i.push({p:V((s()-.5)*140,(s()-.5)*50,(s()-.5)*140),hub:!1,ci:-1,s:.2+s()*.3});const l=i.length,f=new Ht(1,2),c=new de({vertexShader:ps,fragmentShader:ms,uniforms:{uC1:{value:new U(.1,.5,.5)},uC2:{value:new U(1,.7,.4)},uFog:{value:t},uFogD:{value:.011},uWaveC:{value:new re},uWaveR:{value:-99}}}),m=new St(f,c,l),x=new Float32Array(l),p=new Float32Array(l),h=new Tt;i.forEach((d,_)=>{h.compose(d.p,new Gt,V(d.s,d.s,d.s)),m.setMatrixAt(_,h),x[_]=d.s,p[_]=d.hub?1:0}),f.setAttribute("aS",new Ue(x,1)),f.setAttribute("aHub",new Ue(p,1)),m.frustumCulled=!1,e.add(m);const M=[],H=[],W=[],w=(d,_)=>{const y=s();M.push(d.x,d.y,d.z,_.x,_.y,_.z),H.push(0,1),W.push(y,y)};i.forEach((d,_)=>{const y=[];for(let P=0;P<l;P++)P!==_&&d.ci===i[P].ci&&y.push([d.p.distanceToSquared(i[P].p),P]);y.sort((P,q)=>P[0]-q[0]);const B=d.hub?5:2;for(let P=0;P<Math.min(B,y.length);P++)(_<y[P][1]||s()<.3)&&w(d.p,i[y[P][1]].p);if(!d.hub&&s()<.06){const P=i[Math.floor(s()*l)];P!==d&&w(d.p,P.p)}});for(let d=0;d<7;d++)for(let _=d+1;_<7;_++)s()<.55&&w(o[d],o[_]);const C=new Ie;C.setAttribute("position",new Pe(M,3)),C.setAttribute("aT",new Pe(H,1)),C.setAttribute("aPh",new Pe(W,1));const z=new de({vertexShader:gs,fragmentShader:ws,transparent:!0,depthWrite:!1,blending:Ce,uniforms:{uC1:c.uniforms.uC1,uC2:c.uniforms.uC2,uTime:{value:0},uFogD:c.uniforms.uFogD,uWaveC:c.uniforms.uWaveC,uWaveR:c.uniforms.uWaveR}}),F=new _t(C,z);F.frustumCulled=!1,e.add(F);const S=520,T=new Float32Array(S*3),b=new Float32Array(S);for(let d=0;d<S;d++)T[d*3]=(s()-.5)*150,T[d*3+1]=(s()-.5)*60,T[d*3+2]=(s()-.5)*150,b[d]=.1+s()*.6;const G=new Ie;G.setAttribute("position",new xe(T,3)),G.setAttribute("aSz",new xe(b,1));const Q=new de({vertexShader:xs,fragmentShader:ys,transparent:!0,depthWrite:!1,blending:Ce,uniforms:{uScale:{value:300},uTime:{value:0},uC:{value:new U(.5,.8,.8)}}}),se=new ot(G,Q);se.frustumCulled=!1,e.add(se);let N=0;const u=i.map((d,_)=>d.hub?_:-1).filter(d=>d>=0);function g(d,_){const{k:y,lt:B,u:P}=Ft(d);let q,j,Z,ce=0,Me=0,E=.2;const O=o,Y=N;if(y===0){const L=Ne(P),le=O[(0+Y)%7];q=le.clone().add(V(D(-34,-9,L),D(8,2,L),D(44,15,L))),j=le.clone().add(V(D(0,3,L),0,0)),Z=D(52,42,L),ce=.05-.07*P,Me=.04}else if(y===1){const L=O[(1+Y)%7],le=.5+P*1.5,me=D(26,15,Ze(P));q=L.clone().add(V(Math.cos(le)*me,D(7,3,P),Math.sin(le)*me)),j=L.clone(),Z=40,ce=.02,E=.14}else if(y===2){const L=Ze(P),le=O[(2+Y)%7],me=O[(3+Y)%7],Le=le.clone().lerp(me,L);q=Le.clone().add(V(0,-2.5,16)),q.x+=D(-6,6,L),j=Le.clone().add(V(D(6,14,L)*Math.sign(me.x-le.x||1),1,-4)),Z=58,ce=-.04+.06*P,Me=.035}else if(y===3){const L=Ne(P),le=.4+P*.55,me=D(34,128,L);q=V(Math.cos(le)*me,D(8,46,L),Math.sin(le)*me),j=V(0,0,0),Z=D(48,42,L),ce=D(.05,-.02,L),Me=.012,E=.3}else{const L=Ze(P),le=O[(4+Y)%7];q=le.clone().add(V(D(9,5.5,L),D(2.2,.8,L),D(12,8.5,L))),j=le.clone().add(V(D(-.6,.5,L),0,0)),Z=D(34,26,L),ce=D(.04,-.03,L),E=.1}return q.x+=Ee(d,.05,1.4),q.y+=Ee(d,.04,1.1),_.pos=q,_.tgt=j,_.fov=Z,_.roll=ce+Ee(d,.004),_.zoom=Me,_.sharp=E,_.k=y,_.lt=B,_}function A(d,_){const y=Math.floor(d/2.5),B=d-y*2.5,P=u[(y+N)%u.length];c.uniforms.uWaveC.value.copy(i[P].p),c.uniforms.uWaveR.value=B*15-4,z.uniforms.uTime.value=d,Q.uniforms.uTime.value=d,Q.uniforms.uScale.value=n.rt.height*.5/Math.tan(je.degToRad(_.fov)/2)*.12}return{scene:e,cam:n.cam,rt:n.rt,setLook(d,_,y){const B=new U(d),P={};B.getHSL(P);const q=(j,Z,ce)=>new U().setHSL((j+1)%1,Z,ce,De);c.uniforms.uC1.value.copy(q(P.h,.5,.34)),c.uniforms.uC2.value.copy(q(P.h+.09,.85,.62)).multiplyScalar(1.3),Q.uniforms.uC.value.copy(q(P.h+.03,.5,.6)),N=y%7},render(d,_,y,B){return n.frame(g,A,d,_,y,B,null)},warm(){r.compile(e,n.cam)}}}),Oe=18,Ss=`
  attribute float aSeed; attribute float aH;
  varying vec3 vW; varying vec3 vNw; varying float vSeed; varying float vH; varying float vDist;
  void main() {
    mat4 m = modelMatrix * instanceMatrix;
    vec4 wp = m * vec4(position, 1.0);
    vW = wp.xyz; vNw = normalize(mat3(m) * normal) ; vSeed = aSeed; vH = aH;
    vec4 mv = viewMatrix * wp; vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Ts=`
  precision highp float;
  varying vec3 vW; varying vec3 vNw; varying float vSeed; varying float vH; varying float vDist;
  uniform vec3 uAcc, uWarm, uCool, uFog; uniform float uTime, uFogD;
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  void main() {
    vec3 n = normalize(vNw);
    float side = step(abs(n.y), 0.5);
    bool xf = abs(n.x) > 0.5;
    vec2 g = vec2(xf ? vW.z : vW.x, vW.y) / vec2(1.15, 1.9);
    vec2 cell = floor(g), f = fract(g);
    float win = step(0.2, f.x) * step(f.x, 0.8) * step(0.22, f.y) * step(f.y, 0.78);
    float r = h21(cell + vSeed * 37.0 + (xf ? 11.0 : 0.0));
    float lit = step(0.62, r) * (0.75 + 0.25 * sin(uTime * (0.4 + r * 2.0) + r * 40.0));
    vec3 wc = mix(uWarm, uCool, step(0.78, fract(r * 7.0)));
    vec3 base = mix(vec3(0.010, 0.016, 0.03), vec3(0.03, 0.05, 0.085), clamp(vW.y / 120.0, 0.0, 1.0));
    base += (xf ? 0.012 : 0.0) + (1.0 - side) * vec3(0.02, 0.03, 0.045);
    vec3 col = base + side * win * lit * wc * 1.5;
    // a bright accent band near the crown of the tall ones
    float crown = smoothstep(vH - 2.2, vH - 0.2, vW.y) * step(30.0, vH);
    col += uAcc * crown * (0.6 + 0.3 * sin(uTime * 1.3 + vSeed * 20.0)) * side;
    col += uAcc * 0.18 * smoothstep(0.0, 1.0, 1.0 - vW.y / 18.0) * side * 0.5;
    float fog = 1.0 - exp(-uFogD * uFogD * vDist * vDist);
    float low = exp(-max(vW.y, 0.0) * 0.012);
    col = mix(col, uFog, clamp(fog * (0.55 + 0.45 * low), 0.0, 1.0));
    gl_FragColor = vec4(col, 1.0);
  }
`,_s="varying vec3 vW; varying float vDist; void main() { vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz; vec4 mv = viewMatrix * wp; vDist = -mv.z; gl_Position = projectionMatrix * mv; }",Cs=`
  precision highp float;
  varying vec3 vW; varying float vDist;
  uniform vec3 uAcc, uFog; uniform float uFogD;
  void main() {
    vec2 q = mod(vW.xz, ${Oe}.0);
    vec2 m = abs(q - ${Oe/2}.0);
    float streetX = step(m.x, 3.0), streetZ = step(m.y, 3.0);
    float st = max(streetX, streetZ);
    vec3 col = mix(vec3(0.006, 0.01, 0.018), vec3(0.016, 0.022, 0.034), st);
    float dash = step(0.5, fract((streetX > 0.5 ? vW.z : vW.x) / 5.0)) * (1.0 - smoothstep(0.0, 0.18, min(m.x, m.y)));
    col += vec3(0.2, 0.16, 0.1) * 0.12 * dash * st;
    // curb lines catch the accent
    float curb = (1.0 - smoothstep(0.0, 0.16, abs(m.x - 3.0))) + (1.0 - smoothstep(0.0, 0.16, abs(m.y - 3.0)));
    col += uAcc * 0.13 * curb;
    float fog = 1.0 - exp(-uFogD * uFogD * vDist * vDist);
    gl_FragColor = vec4(mix(col, uFog, clamp(fog, 0.0, 1.0)), 1.0);
  }
`,As=`
  attribute vec4 aDef; // x: axis, y: street line, z: lane, w: speed (signed)
  attribute float aPh;
  varying vec3 vC; varying float vDist;
  uniform float uTime; uniform vec2 uBase, uLen; uniform vec3 uFog;
  void main() {
    float ax = aDef.x;
    float L = ax < 0.5 ? uLen.x : uLen.y, B = ax < 0.5 ? uBase.x : uBase.y;
    float s = B + mod(aPh * L + uTime * aDef.w, L);
    vec3 loc = position * vec3(0.5, 0.22, 3.2);
    vec3 wp;
    if (ax < 0.5) wp = vec3(aDef.y + aDef.z + loc.x, 0.3 + loc.y, s + loc.z);
    else wp = vec3(s + loc.z, 0.3 + loc.y, aDef.y + aDef.z + loc.x);
    vec4 mv = viewMatrix * vec4(wp, 1.0);
    vDist = -mv.z;
    vC = aDef.w > 0.0 ? vec3(2.4, 2.1, 1.6) : vec3(2.6, 0.15, 0.1);
    gl_Position = projectionMatrix * mv;
  }
`,Ps="precision highp float; varying vec3 vC; varying float vDist; uniform vec3 uFog; uniform float uFogD; void main() { float fog = 1.0 - exp(-uFogD * uFogD * vDist * vDist); gl_FragColor = vec4(mix(vC, uFog, fog), 1.0); }",zs="varying vec3 vD; void main() { vD = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",Fs="precision highp float; varying vec3 vD; uniform vec3 uHor, uTop; void main() { float h = normalize(vD).y; vec3 c = mix(uHor, uTop, smoothstep(0.0, 0.6, h)); c = mix(c, uHor * 0.5, smoothstep(0.0, -0.2, h)); gl_FragColor = vec4(c, 1.0); }",ks="varying vec3 vN; varying vec3 vV; varying float vY; void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vY = position.y / 80.0 + 0.5; gl_Position = projectionMatrix * mv; }",Ds="precision highp float; varying vec3 vN; varying vec3 vV; varying float vY; uniform vec3 uC; uniform float uTime; void main() { float f = pow(abs(dot(normalize(vN), normalize(vV))), 1.6); float a = f * (1.0 - vY * 0.8) * (0.5 + 0.35 * sin(uTime * 2.0 + vY * 9.0)); gl_FragColor = vec4(uC * a, 1.0); }",Rs=new WeakMap,Is=kt(Rs,r=>{const e=new Je,t=new U(.012,.02,.034),n=zt(r,e),s=Pt(5521),o=new U(.1,.55,.6),i=.0042,a=new ye(new wo(1500,24,12),new de({vertexShader:zs,fragmentShader:Fs,side:ia,depthWrite:!1,uniforms:{uHor:{value:new U(.03,.06,.1)},uTop:{value:new U(.002,.005,.012)}}}));a.frustumCulled=!1,a.renderOrder=-5,e.add(a);const l=[],f=0,c=-6;for(let y=-11;y<=11;y++)for(let B=-24;B<=5;B++){const P=y*Oe,q=B*Oe,j=(y-f)*(y-f)+(B-c)*(B-c),Z=Math.exp(-j/70);let ce=7+Math.pow(s(),2.2)*40+Z*60*(.4+s());if(s()<.08)continue;y===f&&B===c&&(ce=168);const Me=8.5+s()*3.2,E=8.5+s()*3.2;l.push({x:P,z:q,w:y===f&&B===c?11:Me,d:y===f&&B===c?11:E,h:ce,s:s()})}const m=new Ge(1,1,1);m.translate(0,.5,0);const x=new de({vertexShader:Ss,fragmentShader:Ts,uniforms:{uAcc:{value:o},uWarm:{value:new U(1,.62,.3)},uCool:{value:new U(.5,.75,1)},uFog:{value:t},uTime:{value:0},uFogD:{value:i}}}),p=new St(m,x,l.length),h=new Float32Array(l.length),M=new Float32Array(l.length),H=new Tt;l.forEach((y,B)=>{H.compose(V(y.x,0,y.z),new Gt,V(y.w,y.h,y.d)),p.setMatrixAt(B,H),h[B]=y.s,M[B]=y.h}),m.setAttribute("aSeed",new Ue(h,1)),m.setAttribute("aH",new Ue(M,1)),p.frustumCulled=!1,e.add(p);const W=new ye(new He(1400,1400),new de({vertexShader:_s,fragmentShader:Cs,uniforms:{uAcc:{value:o},uFog:{value:t},uFogD:{value:i}}}));W.rotation.x=-Math.PI/2,W.position.set(0,0,-200),e.add(W);const w=760,C=new Float32Array(w*4),z=new Float32Array(w);for(let y=0;y<w;y++){const B=s()<.62?0:1,q=((B===0?Math.floor(s()*23)-11:Math.floor(s()*29)-24)+.5)*Oe,j=s()<.5?1:-1;C[y*4]=B,C[y*4+1]=q,C[y*4+2]=j*(.9+s()*1.1),C[y*4+3]=j*(9+s()*16),z[y]=s()}const F=new $t,S=new Ge(1,1,1);F.index=S.index,F.setAttribute("position",S.attributes.position),F.setAttribute("aDef",new Ue(C,4)),F.setAttribute("aPh",new Ue(z,1)),F.instanceCount=w;const T=new de({vertexShader:As,fragmentShader:Ps,uniforms:{uTime:{value:0},uBase:{value:new we(-470,-230)},uLen:{value:new we(560,480)},uFog:{value:t},uFogD:{value:i}}}),b=new ye(F,T);b.frustumCulled=!1,e.add(b);const G=f*Oe,Q=c*Oe,se=new de({vertexShader:ks,fragmentShader:Ds,transparent:!0,depthWrite:!1,blending:Ce,side:it,uniforms:{uC:{value:o.clone().multiplyScalar(1.6)},uTime:{value:0}}}),N=new ye(new ut(1.6,1.6,160,20,1,!0),se);N.position.set(G,238,Q),e.add(N);const u=new Ke({color:o.clone().multiplyScalar(2.6),blending:Ce,transparent:!0,depthWrite:!1,fog:!1}),g=[0,1,2].map(y=>{const B=new ye(new To(16+y*7,.16,6,96),u);return B.position.set(G,182+y*9,Q),e.add(B),B});[[-4,-10],[5,-3],[-7,-2],[7,-12]].forEach(([y,B])=>{const P=new ye(new ut(.9,.9,120,14,1,!0),se);P.position.set(y*Oe,80,B*Oe),e.add(P)});const A=V(G,0,Q);function d(y,B){const{k:P,lt:q,u:j}=Ft(y);let Z,ce,Me,E=0,O=0,Y=.2;if(P===0){const L=D(34,-96,j);Z=V(Oe/2+.5*Math.sin(y),D(14,24,Ze(j)),L),ce=V(Oe/2,D(12,40,j),L-46),Me=62,E=.03*Math.sin(y*.7),O=.055}else if(P===1){const L=Ne(j);Z=V(D(Oe/2+6,34,L),D(2.2,96,L),D(-30,-34,L)),ce=V(A.x,D(60,112,L),A.z),Me=D(44,40,L),E=D(.05,-.03,L),O=.02}else if(P===2)Z=V(Oe/2+1.2,1.7,D(-8,-112,j)),ce=V(Oe/2-16,9+8*j,Z.z-34),Me=54,E=.025;else if(P===3){const L=.35+j*1.5;Z=V(A.x+Math.cos(L)*66,D(58,40,j),A.z+Math.sin(L)*66),ce=V(A.x,84,A.z),Me=40,E=D(.05,-.04,j),Y=.18}else{const L=Ne(j);Z=V(D(70,30,L),D(148,92,L),D(10,-48,L)),ce=V(0,0,D(-110,-96,L)),Me=40,E=D(-.04,.03,L),O=.012,Y=.28}return Z.x+=Ee(y,.07,1.3),Z.y+=Ee(y,.05,1.1),B.pos=Z,B.tgt=ce,B.fov=Me,B.roll=E+Ee(y,.003),B.zoom=O,B.sharp=Y,B.k=P,B.lt=q,B}function _(y,B){x.uniforms.uTime.value=y,T.uniforms.uTime.value=y,se.uniforms.uTime.value=y,a.position.copy(B.position),g.forEach((P,q)=>{P.rotation.x=Math.PI/2+.28*Math.sin(y*.5+q),P.rotation.y=y*(.3+q*.12)*(q%2?-1:1)})}return{scene:e,cam:n.cam,rt:n.rt,setLook(y){const B=new U(y),P={};B.getHSL(P);const q=(j,Z,ce)=>new U().setHSL((j+1)%1,Z,ce,De);o.copy(q(P.h,.75,.5)),se.uniforms.uC.value.copy(o).multiplyScalar(1.6),u.color.copy(o).multiplyScalar(2.6),a.material.uniforms.uHor.value.copy(q(P.h,.5,.14))},render(y,B,P,q){return n.frame(d,_,y,B,P,q,null)},warm(){r.compile(e,n.cam)}}}),lo=6,co=1.7,rt=280,Es=.62,Ls=`
  attribute vec3 aPos; attribute float aAng; attribute vec2 aSize; attribute vec3 aInfo; // side, seed, kind
  varying vec2 vUv; varying vec2 vSize; varying vec3 vInfo; varying float vWave; varying float vDist;
  uniform float uWaveZ;
  void main() {
    vec3 radial = vec3(cos(aAng), sin(aAng), 0.0);
    vec3 n = normalize(-radial * 0.78 + vec3(0.0, 0.0, 0.62));
    vec3 up = vec3(-sin(aAng), cos(aAng), 0.0);
    vec3 right = normalize(cross(up, n));
    vec3 wp = aPos + right * position.x * aSize.x + up * position.y * aSize.y;
    vec4 mv = viewMatrix * vec4(wp, 1.0);
    vUv = uv; vSize = aSize; vInfo = aInfo; vDist = -mv.z;
    vWave = exp(-pow((aPos.z - uWaveZ) * 0.085, 2.0));
    gl_Position = projectionMatrix * mv;
  }
`,Us=`
  precision highp float;
  varying vec2 vUv; varying vec2 vSize; varying vec3 vInfo; varying float vWave; varying float vDist;
  uniform vec3 uC1, uC2; uniform float uTime, uFogD;
  float h11(float n) { return fract(sin(n * 91.7) * 43758.5453); }
  float sdBox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
  void main() {
    vec2 p = (vUv - 0.5) * vSize;
    float side = vInfo.x, seed = vInfo.y, kind = vInfo.z;
    vec3 tint = mix(uC2, uC1, side);
    float rad = min(vSize.y * 0.5, 0.55);
    float d = sdBox(p, vSize * 0.5 - 0.02, rad);
    float inside = smoothstep(0.015, -0.015, d);
    float border = exp(-abs(d) * 22.0);
    vec3 col = tint * (0.13 * inside + border * 1.15);
    if (kind > 0.5) {                                   // typing indicator: three bouncing dots
      for (int i = 0; i < 3; i++) {
        float fi = float(i);
        float by = max(0.0, sin(uTime * 5.5 - fi * 0.9)) * 0.16;
        float dd = length(p - vec2((fi - 1.0) * 0.42, by - 0.02)) - 0.11;
        col += tint * 1.7 * smoothstep(0.03, -0.02, dd) * inside;
      }
    } else {                                            // lines of text
      float lines = 1.0 + floor(h11(seed) * 2.99);
      for (int i = 0; i < 3; i++) {
        float fi = float(i);
        if (fi >= lines) break;
        float yc = (lines - 1.0) * 0.5 * 0.34 - fi * 0.34;
        float len = (0.35 + 0.65 * h11(seed * 7.0 + fi * 3.1)) * (vSize.x - 1.0);
        float x0 = -vSize.x * 0.5 + 0.5;
        float bar = step(abs(p.y - yc), 0.065) * step(x0, p.x) * step(p.x, x0 + len);
        col += tint * bar * 0.85 * inside;
      }
    }
    col *= 1.0 + vWave * 2.4;
    col += tint * vWave * border * 1.6;
    float fade = exp(-uFogD * uFogD * vDist * vDist);
    gl_FragColor = vec4(col * fade, 1.0);
  }
`,Ws="attribute float aT; attribute float aPh; varying float vT; varying float vPh; varying float vDist; void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vT = aT; vPh = aPh; vDist = -mv.z; gl_Position = projectionMatrix * mv; }",Bs=`precision highp float; varying float vT; varying float vPh; varying float vDist; uniform vec3 uC; uniform float uTime, uFogD;
  void main() { float ph = fract(uTime * 0.16 + vPh); float pulse = exp(-pow((ph - vT) * 28.0, 2.0)) * 2.4; float a = (0.1 + pulse) * exp(-uFogD * uFogD * vDist * vDist * 0.7); gl_FragColor = vec4(uC * a, 1.0); }`,Os="attribute float aSz; varying float vA; uniform float uScale, uTime; void main() { vec3 p = position + vec3(sin(uTime * 0.3 + aSz * 50.0), cos(uTime * 0.25 + aSz * 31.0), 0.0) * 0.6; vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; float d = max(-mv.z, 0.1); gl_PointSize = clamp(aSz * uScale / d, 1.0, 22.0); vA = clamp(1.3 - d * 0.014, 0.0, 1.0) * 0.6; }",Ns="precision highp float; varying float vA; uniform vec3 uC; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float a = smoothstep(1.0, 0.0, dot(q, q)); gl_FragColor = vec4(uC * a * vA, 1.0); }",Vs=new WeakMap,Gs=kt(Vs,r=>{const e=new Je;e.background=new U(.004,.008,.016);const t=zt(r,e),n=Pt(40417),s=.009,o=new Float32Array(rt*3),i=new Float32Array(rt),a=new Float32Array(rt*2),l=new Float32Array(rt*3),f=[];for(let A=0;A<rt;A++){const d=A*Es+n()*.15,_=n()<.5?1:0,y=n()<.09,B=y?1.9:2.6+n()*4.2,P=y?1:1+Math.floor(n()*2.99)*.34+.35,q=-10-A*co,j=lo+(n()-.5)*1.4;o.set([Math.cos(d)*j,Math.sin(d)*j,q],A*3),i[A]=d,a.set([B,P],A*2),l.set([_,n()*50,y?1:0],A*3),f.push({x:Math.cos(d)*j,y:Math.sin(d)*j,z:q,ang:d})}const c=new $t,m=new He(1,1);c.index=m.index,c.setAttribute("position",m.attributes.position),c.setAttribute("uv",m.attributes.uv),c.setAttribute("aPos",new Ue(o,3)),c.setAttribute("aAng",new Ue(i,1)),c.setAttribute("aSize",new Ue(a,2)),c.setAttribute("aInfo",new Ue(l,3)),c.instanceCount=rt;const x=new de({vertexShader:Ls,fragmentShader:Us,transparent:!0,depthWrite:!1,blending:Ce,side:it,uniforms:{uC1:{value:new U(.2,.8,.7)},uC2:{value:new U(.45,.55,.9)},uTime:{value:0},uWaveZ:{value:0},uFogD:{value:s}}}),p=new ye(c,x);p.frustumCulled=!1,e.add(p);const h=[],M=[],H=[],W=150,w=rt*co+20;for(let A=0;A<22;A++){const d=n()*6.28,_=2.5+n()*4,y=(n()-.5)*2.2,B=n();for(let P=0;P<W;P++)for(const q of[0,1]){const j=(P+q)/W,Z=d+y*j*3;h.push(Math.cos(Z)*_,Math.sin(Z)*_,-8-j*w),M.push(j),H.push(B)}}const C=new Ie;C.setAttribute("position",new Pe(h,3)),C.setAttribute("aT",new Pe(M,1)),C.setAttribute("aPh",new Pe(H,1));const z=new de({vertexShader:Ws,fragmentShader:Bs,transparent:!0,depthWrite:!1,blending:Ce,uniforms:{uC:{value:new U(.2,.8,.7)},uTime:{value:0},uFogD:{value:s}}}),F=new _t(C,z);F.frustumCulled=!1,e.add(F);const S=420,T=new Float32Array(S*3),b=new Float32Array(S);for(let A=0;A<S;A++){const d=n()*6.28,_=1.5+Math.pow(n(),.6)*16;T.set([Math.cos(d)*_,Math.sin(d)*_,-n()*(w+40)],A*3),b[A]=.12+n()*.5}const G=new Ie;G.setAttribute("position",new xe(T,3)),G.setAttribute("aSz",new xe(b,1));const Q=new de({vertexShader:Os,fragmentShader:Ns,transparent:!0,depthWrite:!1,blending:Ce,uniforms:{uScale:{value:300},uTime:{value:0},uC:{value:new U(.4,.8,.8)}}}),se=new ot(G,Q);se.frustumCulled=!1,e.add(se);let N=0;function u(A,d){const{k:_,lt:y,u:B}=Ft(A);let P,q,j,Z=0,ce=0,Me=.2;const E=N*3;if(_===0){const O=-(14+19*y+E);P=V(.7*Math.sin(A*.9),.5*Math.cos(A*.7),O),q=V(0,0,O-34),j=72,Z=.3*Math.sin(A*.45),ce=.065}else if(_===1){const O=-(120+11*y+E),Y=.9+.35*B;P=V(Math.cos(Y)*3.2,Math.sin(Y)*3.2,O),q=V(Math.cos(Y+.12)*lo,Math.sin(Y+.12)*lo,O-14),j=54,Z=Y-1.2}else if(_===2){const O=f[48+N*2],Y=Ze(B),L=V(-Math.cos(O.ang)*.78,-Math.sin(O.ang)*.78,.62).normalize();P=V(O.x,O.y,O.z).addScaledVector(L,D(12,7.5,Y)).add(V(.5*(1-Y),.3,0)),q=V(O.x,O.y,O.z),j=D(36,28,Y),Z=O.ang-Math.PI/2+.05,Me=.1}else if(_===3){const O=Ne(B);P=V(D(30,62,O),D(14,30,O),D(-24,12,O)),q=V(0,0,-170),j=D(46,40,O),Z=D(.06,-.04,O),ce=.01,Me=.3}else{const O=-(260-24*y+E);P=V(1*Math.sin(A*1.2),.8*Math.cos(A*1),O),q=V(0,0,O+38),j=80,Z=.4*Math.sin(A*.6),ce=.08}return P.x+=Ee(A,.04,1.3),P.y+=Ee(A,.035,1.1),d.pos=P,d.tgt=q,d.fov=j,d.roll=Z+Ee(A,.004),d.zoom=ce,d.sharp=Me,d.k=_,d.lt=y,d}function g(A,d){x.uniforms.uTime.value=A,z.uniforms.uTime.value=A,Q.uniforms.uTime.value=A,x.uniforms.uWaveZ.value=-(A*46%(rt*co)),Q.uniforms.uScale.value=t.rt.height*.5/Math.tan(je.degToRad(d.fov)/2)*.12}return{scene:e,cam:t.cam,rt:t.rt,setLook(A,d,_){const y=new U(A),B={};y.getHSL(B);const P=(q,j,Z)=>new U().setHSL((q%1+1)%1,j,Z,De);x.uniforms.uC1.value.copy(P(B.h,.8,.55)).multiplyScalar(1.3),x.uniforms.uC2.value.copy(P(B.h+.5,.45,.62)),z.uniforms.uC.value.copy(P(B.h,.8,.55)),Q.uniforms.uC.value.copy(P(B.h+.05,.5,.6)),N=_%5},render(A,d,_,y){return t.frame(u,g,A,d,_,y,null)},warm(){r.compile(e,t.cam)}}}),Hs=`
  attribute float aSeed; attribute float aCl;
  uniform vec3 uQ; uniform float uQR, uQK, uScale, uT, uAmt;
  varying float vHot; varying float vRing; varying float vA; varying float vCl; varying float vSeed;
  void main() {
    vec3 p = position + 0.35 * vec3(sin(uT * 0.4 + aSeed * 40.0), cos(uT * 0.33 + aSeed * 27.0), sin(uT * 0.27 + aSeed * 13.0));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float d = distance(p, uQ);
    vRing = exp(-pow((d - uQR) * 0.4, 2.0)) * uAmt;
    vHot = smoothstep(uQK, uQK - 3.0, d) * step(aSeed, 0.4) * uAmt;
    float dist = max(-mv.z, 0.1);
    gl_PointSize = clamp((0.2 + aSeed * 0.24 + vHot * 0.95 + vRing * 0.4) * uScale / dist, 1.0, 20.0);
    vA = clamp(1.3 - dist * 0.011, 0.0, 1.0);
    vCl = aCl; vSeed = aSeed;
    gl_Position = projectionMatrix * mv;
  }
`,$s=`
  precision highp float;
  varying float vHot; varying float vRing; varying float vA; varying float vCl; varying float vSeed;
  uniform vec3 uCoolA, uCoolB, uGold;
  void main() {
    vec2 q = gl_PointCoord * 2.0 - 1.0;
    float a = smoothstep(1.0, 0.0, dot(q, q));
    vec3 base = mix(uCoolA, uCoolB, fract(vCl * 0.37 + vSeed * 0.2));
    vec3 col = base * 0.9 + uGold * vRing * 1.3 + uGold * vHot * 2.4;
    gl_FragColor = vec4(col * a * vA, 1.0);
  }
`,qs=`
  attribute vec3 aStart; attribute float aSeed;
  uniform float uT, uAmt; uniform vec3 uRight, uUp, uC;
  varying vec2 vUv; varying float vF; varying float vSeedF;
  void main() {
    float f = fract(uT * 0.075 + aSeed);
    vec3 rel = mix(aStart, vec3(0.0), pow(f, 1.35));
    float ang = f * (1.2 + aSeed * 1.6);
    rel.xz = mat2(cos(ang), sin(ang), -sin(ang), cos(ang)) * rel.xz;
    vec3 c = uC + rel;
    vec2 size = vec2(2.6, 3.4) * (1.0 - smoothstep(0.62, 1.0, f) * 0.96) * (0.8 + aSeed * 0.5);
    float rz = (aSeed - 0.5) * 0.9;
    vec2 pq = position.xy * size; pq = mat2(cos(rz), sin(rz), -sin(rz), cos(rz)) * pq;
    vec3 wp = c + uRight * pq.x + uUp * pq.y;
    vUv = uv; vF = f; vSeedF = aSeed * 50.0;
    gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
  }
`,Qs=`
  precision highp float;
  varying vec2 vUv; varying float vF; varying float vSeedF;
  uniform vec3 uPaper, uGold; uniform float uAmt;
  float h11(float n) { return fract(sin(n * 91.7) * 43758.5453); }
  void main() {
    vec2 p = vUv - 0.5;
    vec2 b = abs(p) - vec2(0.5 - 0.03);
    float d = length(max(b, 0.0)) + min(max(b.x, b.y), 0.0) - 0.0;
    float edge = exp(-abs(d + 0.012) * 70.0);
    float inside = step(d, 0.0);
    // lines of text, ivory above the scan line and gold once scanned
    float scanY = 1.0 - clamp((vF - 0.5) / 0.32, 0.0, 1.0);
    float scanned = step(vUv.y, scanY + 0.0) ;
    float rows = 10.0, row = floor(vUv.y * rows);
    float within = step(abs(fract(vUv.y * rows) - 0.5), 0.14) * step(0.12, vUv.x) * step(vUv.x, 0.12 + 0.76 * (0.35 + 0.65 * h11(row + vSeedF)));
    float title = step(0.86, vUv.y) * step(vUv.y, 0.92) * step(0.12, vUv.x) * step(vUv.x, 0.5);
    vec3 ink = mix(uGold * 1.8, uPaper, scanned);
    vec3 col = uPaper * 0.1 * inside + uPaper * edge * 0.8 + ink * (within * 0.55 + title * 0.9) * inside;
    float band = exp(-abs(vUv.y - scanY) * 38.0) * step(0.5, vF) * step(vF, 0.86);
    col += uGold * 2.6 * band * inside;
    float a = smoothstep(0.0, 0.1, vF) * (1.0 - smoothstep(0.88, 1.0, vF));
    gl_FragColor = vec4(col * a * (0.55 + uAmt * 0.6), 1.0);
  }
`,js="attribute float aOrd; varying float vOrd; varying float vT; attribute float aT; uniform float uDraw; varying float vDist; void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vOrd = aOrd; vT = aT; vDist = -mv.z; gl_Position = projectionMatrix * mv; }",Ys=`precision highp float; varying float vOrd; varying float vT; varying float vDist; uniform float uDraw; uniform vec3 uGold; uniform float uTime;
  void main() { float head = uDraw * 1.25 - vOrd; float on = smoothstep(vT * 0.2, vT * 0.2 + 0.05, head); float tip = exp(-pow(head - vT * 0.2 - 0.02, 2.0) * 60.0); float a = on * (0.5 + tip * 2.5) * clamp(1.4 - vDist * 0.012, 0.0, 1.0); gl_FragColor = vec4(uGold * a, 1.0); }`,Xs="attribute float aOrd; uniform float uScale, uDraw, uTime; varying float vOn; void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); float dist = max(-mv.z, 0.1); vOn = smoothstep(aOrd * 0.8 + 0.2, aOrd * 0.8 + 0.4, uDraw); gl_PointSize = clamp((2.4 + 0.5 * sin(uTime * 3.0 + aOrd * 20.0)) * uScale / dist, 2.0, 70.0) * vOn; gl_Position = projectionMatrix * mv; }",Ks="precision highp float; varying float vOn; uniform vec3 uGold; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float r = length(q); float ring = exp(-pow((r - 0.62) * 9.0, 2.0)); float core = exp(-r * r * 30.0); gl_FragColor = vec4(uGold * (ring * 1.3 + core * 2.0) * vOn * step(r, 1.0), 1.0); }",Zs=new WeakMap,Js=kt(Zs,r=>{const e=new Je;e.background=new U(.004,.005,.014);const t=zt(r,e),n=Pt(90210),s=()=>(n()+n()+n()-1.5)*2,o=[];for(let E=0;E<7;E++){const O=E/7*Math.PI*2+.4,Y=9+n()*8;o.push(V(Math.cos(O)*Y,(n()-.5)*12,Math.sin(O)*Y))}const i=5600,a=new Float32Array(i*3),l=new Float32Array(i),f=new Float32Array(i),c=[];for(let E=0;E<i;E++){const O=n()<.14,Y=Math.floor(n()*7),L=O?V((n()-.5)*50,(n()-.5)*26,(n()-.5)*50):o[Y].clone().add(V(s()*4.4,s()*3.4,s()*4.4));a.set([L.x,L.y,L.z],E*3),l[E]=n(),f[E]=O?9:Y,!O&&Y===2&&c.push(E)}const m=o[2].clone(),x=new Ie;x.setAttribute("position",new xe(a,3)),x.setAttribute("aSeed",new xe(l,1)),x.setAttribute("aCl",new xe(f,1));const p=new de({vertexShader:Hs,fragmentShader:$s,transparent:!0,depthWrite:!1,blending:Ce,uniforms:{uQ:{value:m},uQR:{value:0},uQK:{value:6.5},uScale:{value:300},uT:{value:0},uAmt:{value:.3},uCoolA:{value:new U(.18,.26,.6)},uCoolB:{value:new U(.4,.3,.7)},uGold:{value:new U(1,.7,.3)}}}),h=new ot(x,p);h.frustumCulled=!1,e.add(h);const M=48,H=new Float32Array(M*3),W=new Float32Array(M);for(let E=0;E<M;E++){const O=n()*6.28,Y=3+n()*15;H.set([Math.cos(O)*Y,(n()-.5)*12,30+n()*30],E*3),W[E]=E/M}const w=new $t,C=new He(1,1);w.index=C.index,w.setAttribute("position",C.attributes.position),w.setAttribute("uv",C.attributes.uv),w.setAttribute("aStart",new Ue(H,3)),w.setAttribute("aSeed",new Ue(W,1)),w.instanceCount=M;const z=new de({vertexShader:qs,fragmentShader:Qs,transparent:!0,depthWrite:!1,blending:Ce,side:it,uniforms:{uT:{value:0},uAmt:{value:.5},uRight:{value:V(1,0,0)},uUp:{value:V(0,1,0)},uC:{value:new re},uPaper:{value:new U(.85,.8,.65)},uGold:{value:new U(1,.7,.3)}}}),F=new ye(w,z);F.frustumCulled=!1,F.renderOrder=2,e.add(F);const S=c.slice(0,60).map(E=>({i:E,p:V(a[E*3],a[E*3+1],a[E*3+2])})).filter(E=>E.p.distanceTo(m)<8).slice(0,34),T=[],b=[],G=[],Q=(E,O)=>{const Y=Math.min(.95,E.p.distanceTo(m)/9*.7+n()*.12);T.push(E.p.x,E.p.y,E.p.z,O.p.x,O.p.y,O.p.z),b.push(Y,Y),G.push(0,1)};S.forEach((E,O)=>{const Y=S.map((L,le)=>[E.p.distanceToSquared(L.p),le]).filter(L=>L[1]!==O).sort((L,le)=>L[0]-le[0]);for(let L=0;L<2;L++)Y[L]&&Y[L][0]<30&&Q(E,S[Y[L][1]])});const se=new Ie;se.setAttribute("position",new Pe(T,3)),se.setAttribute("aOrd",new Pe(b,1)),se.setAttribute("aT",new Pe(G,1));const N=new de({vertexShader:js,fragmentShader:Ys,transparent:!0,depthWrite:!1,blending:Ce,uniforms:{uDraw:{value:0},uGold:p.uniforms.uGold,uTime:{value:0}}}),u=new _t(se,N);u.frustumCulled=!1,e.add(u);const g=[],A=[];S.forEach(E=>{g.push(E.p.x,E.p.y,E.p.z),A.push(Math.min(.95,E.p.distanceTo(m)/9*.7))});const d=new Ie;d.setAttribute("position",new Pe(g,3)),d.setAttribute("aOrd",new Pe(A,1));const _=new de({vertexShader:Xs,fragmentShader:Ks,transparent:!0,depthWrite:!1,blending:Ce,uniforms:{uScale:{value:300},uDraw:N.uniforms.uDraw,uTime:{value:0},uGold:p.uniforms.uGold}}),y=new ot(d,_);y.frustumCulled=!1,e.add(y);const B=new _o({color:new U(.1,.2,.5),transparent:!0,opacity:.28,blending:Ce,depthWrite:!1}),P=new _t(new ua(new Ht(34,2)),B);e.add(P);let q=0;const j=V(1,0,0),Z=V(0,1,0);function ce(E,O){const{k:Y,lt:L,u:le}=Ft(E);let me,Le,$,K=0,ne=0,Se=.2;if(Y===0){const ie=Ne(le);me=V(D(-6,4,ie),D(-9,-3,ie),D(30,20,ie)),Le=V(0,D(2,0,ie),0),$=D(58,50,ie),K=.06-.08*le,ne=.045}else if(Y===1){const ie=.4+le*1.5+q*.3,ge=D(27,17,Ze(le));me=V(Math.cos(ie)*ge,D(7,2,le),Math.sin(ie)*ge),Le=V(0,0,0),$=46,K=.03*Math.sin(E*.5),Se=.15}else if(Y===2){const ie=Ne(le),ge=m.clone().setY(0).normalize();me=m.clone().addScaledVector(ge,D(26,11,ie)).add(V(D(-7,3,ie),D(7,2,ie),0)),Le=m.clone(),$=D(40,34,ie),K=D(-.04,.03,ie),Se=.1}else if(Y===3){const ie=.2+le*1.2+Math.atan2(m.z,m.x);me=m.clone().add(V(Math.cos(ie)*15,D(10,3,le),Math.sin(ie)*15)),Le=m.clone(),$=38,K=D(.05,-.03,le),Se=.14}else{const ie=Ne(le),ge=.9+le*.5,ze=D(20,82,ie);me=V(Math.cos(ge)*ze,D(4,34,ie),Math.sin(ge)*ze),Le=V(0,0,0),$=D(50,44,ie),K=D(.04,-.02,ie),ne=.014,Se=.3}return me.x+=Ee(E,.05,1.3),me.y+=Ee(E,.04,1.1),O.pos=me,O.tgt=Le,O.fov=$,O.roll=K+Ee(E,.004),O.zoom=ne,O.sharp=Se,O.k=Y,O.lt=L,O}function Me(E,O,Y){const L=Y.k,le=Y.lt;O.matrixWorld.extractBasis(j,Z,new re),z.uniforms.uRight.value.copy(j),z.uniforms.uUp.value.copy(Z);const me=t.rt.height*.5/Math.tan(je.degToRad(O.fov)/2)*.11;p.uniforms.uScale.value=me,_.uniforms.uScale.value=me,p.uniforms.uT.value=E,z.uniforms.uT.value=E,N.uniforms.uTime.value=E,_.uniforms.uTime.value=E,z.uniforms.uAmt.value=L===0?1:.35,p.uniforms.uAmt.value=L===2?1:L===1?.45:L>=3?.85:.2,p.uniforms.uQR.value=L===2?2+le*3.4:L===1?le*5%26:5,N.uniforms.uDraw.value=L===3?Ze(le/3.4):L===4?1:0,P.rotation.y=E*.02}return{scene:e,cam:t.cam,rt:t.rt,setLook(E,O,Y){const L=new U(E),le={};L.getHSL(le);const me=(Le,$,K)=>new U().setHSL((Le%1+1)%1,$,K,De);p.uniforms.uCoolA.value.copy(me(le.h,.55,.3)),p.uniforms.uCoolB.value.copy(me(le.h+.12,.45,.4)),B.color.copy(me(le.h,.6,.26)),q=Y%3},render(E,O,Y,L){return t.frame(ce,Me,E,O,Y,L,null)},warm(){r.compile(e,t.cam)}}}),Po=`
  float h11(float n) { return fract(sin(n * 91.7) * 43758.5453); }
  float sdBox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
`,ei=`
  attribute vec3 aPos; attribute vec2 aIdx;
  varying vec2 vUv; varying vec2 vIdx; varying vec3 vW; varying float vDist;
  void main() {
    vec3 wp = aPos + vec3(position.xy * vec2(1.0, 1.28) * 1.0, 0.0);
    vUv = uv; vIdx = aIdx; vW = aPos;
    vec4 mv = viewMatrix * vec4(wp, 1.0); vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,ti=`
  precision highp float;
  ${Po}
  varying vec2 vUv; varying vec2 vIdx; varying vec3 vW; varying float vDist;
  uniform vec3 uIce, uAmber, uRed; uniform float uTime, uScan, uDead, uRec, uFogD;
  void main() {
    vec2 p = (vUv - 0.5) * vec2(1.0, 1.28);
    float d = sdBox(p, vec2(0.46, 0.58), 0.06);
    float inside = smoothstep(0.01, -0.01, d), border = exp(-abs(d) * 30.0);
    float id = vIdx.x * 71.0 + vIdx.y * 13.0;
    float base = 0.1 + 0.1 * h11(id);
    float scan = exp(-pow((vIdx.y - uScan) * 0.55, 2.0));
    float twinkle = step(0.985, h11(id + floor(uTime * 1.5))) * 1.2;
    vec3 col = uIce * (border * (0.5 + base * 2.0) + inside * 0.04);
    float slots = step(abs(fract(vUv.y * 5.0) - 0.5), 0.17) * step(0.2, vUv.x) * step(vUv.x, 0.2 + 0.6 * h11(id + floor(vUv.y * 5.0))) * inside;
    col += uIce * slots * (0.12 + scan * 1.4 + twinkle);
    col += uIce * border * scan * 2.2;
    // crash and recovery
    float dead = uDead * step(uRec, vW.x);
    float edge = exp(-pow((vW.x - uRec) * 0.45, 2.0)) * uDead * step(-50.0, uRec);
    float flick = 0.5 + 0.5 * h11(id + floor(uTime * 9.0));
    col = mix(col, uRed * (border * 0.6 + slots * 0.25) * flick * 0.8, dead);
    col += uAmber * (border * 1.6 + inside * 0.25) * edge;
    gl_FragColor = vec4(col * clamp(1.4 - vDist * 0.006, 0.0, 1.0), 1.0);
  }
`,oi=`
  attribute vec3 aPos; attribute vec3 aInfo; // level, idx, width
  varying vec2 vUv; varying vec3 vInfo; varying float vDist;
  void main() {
    vec3 wp = aPos + vec3(position.xy * vec2(aInfo.z, 1.1), 0.0);
    vUv = uv; vInfo = aInfo;
    vec4 mv = viewMatrix * vec4(wp, 1.0); vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,ai=`
  precision highp float;
  ${Po}
  varying vec2 vUv; varying vec3 vInfo; varying float vDist;
  uniform vec3 uIce, uAmber; uniform vec4 uPath; uniform float uHead, uTime;
  void main() {
    vec2 p = (vUv - 0.5) * vec2(vInfo.z, 1.1);
    float d = sdBox(p, vec2(vInfo.z, 1.1) * 0.5 - 0.02, 0.22);
    float inside = smoothstep(0.012, -0.012, d), border = exp(-abs(d) * 26.0);
    float lv = vInfo.x;
    float pi = lv < 0.5 ? uPath.x : lv < 1.5 ? uPath.y : lv < 2.5 ? uPath.z : uPath.w;
    float on = step(abs(vInfo.y - pi), 0.5) * smoothstep(lv - 0.2, lv + 0.5, uHead);
    float keys = step(abs(fract(vUv.x * 4.0) - 0.5), 0.09) * step(abs(vUv.y - 0.5), 0.12) * inside;
    vec3 col = uIce * (border * 0.55 + inside * 0.05 + keys * 0.3) + uAmber * on * (border * 2.6 + keys * 1.4 + inside * 0.3);
    gl_FragColor = vec4(col * clamp(1.4 - vDist * 0.006, 0.0, 1.0), 1.0);
  }
`,si="attribute float aLv; attribute float aChild; attribute float aT; varying float vLv; varying float vChild; varying float vT; void main() { vLv = aLv; vChild = aChild; vT = aT; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",ii=`precision highp float; varying float vLv; varying float vChild; varying float vT; uniform vec3 uIce, uAmber; uniform vec4 uPath; uniform float uHead;
  void main() { float pi = vLv < 0.5 ? uPath.y : vLv < 1.5 ? uPath.z : uPath.w; float on = step(abs(vChild - pi), 0.5) * smoothstep(vLv + vT * 0.8, vLv + vT * 0.8 + 0.1, uHead); gl_FragColor = vec4(uIce * 0.22 + uAmber * on * 2.2, 1.0); }`,ni=`
  attribute vec3 aLane; attribute float aSeed; // y, z, speed
  uniform float uTime; varying vec2 vUv; varying float vSeed; varying float vDist;
  void main() {
    float x = mod(aSeed * 260.0 + uTime * aLane.z, 260.0) - 130.0;
    vec3 wp = vec3(x, aLane.x, aLane.y) + vec3(position.xy * vec2(1.5, 0.9), 0.0);
    vUv = uv; vSeed = aSeed;
    vec4 mv = viewMatrix * vec4(wp, 1.0); vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,ri=`
  precision highp float;
  ${Po}
  varying vec2 vUv; varying float vSeed; varying float vDist; uniform vec3 uAmber, uIce;
  void main() {
    vec2 p = (vUv - 0.5) * vec2(1.5, 0.9);
    float d = sdBox(p, vec2(0.72, 0.42), 0.08);
    float inside = smoothstep(0.01, -0.01, d), border = exp(-abs(d) * 28.0);
    float bars = step(abs(fract(vUv.x * 6.0) - 0.5), 0.2) * step(abs(vUv.y - 0.5), 0.1 + 0.08 * h11(vSeed * 99.0 + floor(vUv.x * 6.0))) * inside;
    vec3 col = uAmber * (border * 1.3 + inside * 0.07 + bars * 0.8);
    gl_FragColor = vec4(col * clamp(1.5 - vDist * 0.008, 0.0, 1.0), 1.0);
  }
`,li="attribute float aSeed; uniform float uTime, uScale; varying float vA; void main() { float a = uTime * (0.5 + aSeed * 0.9) + aSeed * 40.0; float r = 8.0 + aSeed * 7.0; vec3 p = vec3(cos(a) * r, sin(a * 0.7 + aSeed * 9.0) * 3.0, sin(a) * r) + vec3(0.0, 0.0, 22.0); vec4 mv = modelViewMatrix * vec4(p, 1.0); float d = max(-mv.z, 0.1); gl_PointSize = clamp(0.5 * uScale / d, 1.0, 16.0); vA = 0.9; gl_Position = projectionMatrix * mv; }",ci="precision highp float; varying float vA; uniform vec3 uAmber; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float a = smoothstep(1.0, 0.0, dot(q, q)); gl_FragColor = vec4(uAmber * a * vA * 1.6, 1.0); }",ui=new WeakMap,Go=kt(ui,r=>{const e=new Je;e.background=new U(.004,.006,.012);const t=zt(r,e),n=Pt(2718),s=new U(.3,.55,1),o=new U(1,.62,.2),i=new U(1,.12,.08),a=new He(1,1),l=($,K)=>{const ne=new $t;ne.index=a.index,ne.setAttribute("position",a.attributes.position),ne.setAttribute("uv",a.attributes.uv);for(const[Se,ie,ge]of $)ne.setAttribute(Se,new Ue(ie,ge));return ne.instanceCount=K,ne},f=($,K,ne)=>new de({vertexShader:$,fragmentShader:K,transparent:!0,depthWrite:!1,blending:Ce,side:it,uniforms:ne}),c=58,m=30,x=c*m,p=new Float32Array(x*3),h=new Float32Array(x*2);for(let $=0;$<m;$++)for(let K=0;K<c;K++){const ne=$*c+K,Se=(K-c/2)*1.2,ie=($-m/2)*1.5;p.set([Se,ie,Se*Se/55-6],ne*3),h.set([K,$],ne*2)}const M={uIce:{value:s},uAmber:{value:o},uRed:{value:i},uTime:{value:0},uScan:{value:-9},uDead:{value:0},uRec:{value:99},uFogD:{value:0}},H=new ye(l([["aPos",p,3],["aIdx",h,2]],x),f(ei,ti,M));H.frustumCulled=!1,e.add(H);const W=[1,4,16,64],w=[13,6,-1,-8],C=12,z=[],F=[],S=[];W.forEach(($,K)=>{for(let ne=0;ne<$;ne++){const Se=(ne-($-1)/2)*(K===3?.85:K===2?2.6:K===1?9:0);z.push({l:K,i:ne,x:Se,y:w[K]}),F.push(Se,w[K],C),S.push(K,ne,[2.8,2.4,1.8,.72][K])}});const T={uIce:M.uIce,uAmber:M.uAmber,uPath:{value:new Na(0,0,0,0)},uHead:{value:0},uTime:M.uTime},b=new ye(l([["aPos",new Float32Array(F),3],["aInfo",new Float32Array(S),3]],z.length),f(oi,ai,T));b.frustumCulled=!1,e.add(b);const G=[],Q=[],se=[],N=[];z.filter($=>$.l>0).forEach($=>{const K=z.find(ne=>ne.l===$.l-1&&ne.i===Math.floor($.i/(W[$.l]/W[$.l-1])));G.push(K.x,K.y-.55,C,$.x,$.y+.55,C),Q.push($.l-1,$.l-1),se.push($.i,$.i),N.push(0,1)});const u=new Ie;u.setAttribute("position",new Pe(G,3)),u.setAttribute("aLv",new Pe(Q,1)),u.setAttribute("aChild",new Pe(se,1)),u.setAttribute("aT",new Pe(N,1));const g=new _t(u,new de({vertexShader:si,fragmentShader:ii,transparent:!0,depthWrite:!1,blending:Ce,uniforms:{uIce:M.uIce,uAmber:M.uAmber,uPath:T.uPath,uHead:T.uHead}}));g.frustumCulled=!1,e.add(g);const A=450,d=new Float32Array(A*3),_=new Float32Array(A);for(let $=0;$<3;$++)for(let K=0;K<150;K++){const ne=$*150+K;d.set([-14.5-$*1.6,14-$*2,10+$*3.5],ne*3),_[ne]=(K+n()*.3)/150}const y={uAmber:M.uAmber,uIce:M.uIce,uTime:M.uTime},B=new ye(l([["aLane",d,3],["aSeed",_,1]],A),f(ni,ri,y));B.frustumCulled=!1,e.add(B);const P=new st;P.position.set(0,0,22),e.add(P);const q=new _o({color:s.clone().multiplyScalar(1.1),transparent:!0,opacity:.8,blending:Ce,depthWrite:!1});P.add(new _t(new ua(new Ht(4.2,1)),q));const j=new Ke({color:o.clone().multiplyScalar(2.2),blending:Ce,transparent:!0,opacity:.9,depthWrite:!1});P.add(new ye(new Ht(1.3,2),j));const Z=[0,1,2].map($=>{const K=new ye(new To(6.2+$*1.4,.05,6,120),new Ke({color:s.clone().multiplyScalar(1.6),blending:Ce,transparent:!0,opacity:.7,depthWrite:!1}));return P.add(K),K}),ce=90,Me=new Float32Array(ce),E=new Float32Array(ce*3);for(let $=0;$<ce;$++)Me[$]=n();const O=new Ie;O.setAttribute("position",new xe(E,3)),O.setAttribute("aSeed",new xe(Me,1));const Y={uTime:M.uTime,uScale:{value:300},uAmber:M.uAmber},L=new ot(O,new de({vertexShader:li,fragmentShader:ci,transparent:!0,depthWrite:!1,blending:Ce,uniforms:Y}));L.frustumCulled=!1,e.add(L);let le=0;function me($,K){const{k:ne,lt:Se,u:ie}=Ft($);let ge,ze,We,$e=0,Ye=0,et=.2;if(ne===0){const Fe=Ne(ie);ge=V(D(-22,-6,Fe),D(5,1,Fe),D(46,28,Fe)),ze=V(D(6,0,Fe),0,0),We=54,$e=.05-.07*ie,Ye=.04}else if(ne===1){const Fe=Ne(ie);ge=V(D(-7,7,Fe),D(15,-7,Fe),36),ze=V(0,D(10,-7,Fe),C),We=46,$e=D(.04,-.04,Fe),et=.14}else if(ne===2)ge=V(D(-62,6,ie),-16.4,24),ze=V(ge.x+16,-17.6,10),We=58,$e=-.03,Ye=.065;else if(ne===3){const Fe=Ne(ie);ge=V(D(-8,6,Fe),D(2,4,Fe),D(64,52,Fe)),ze=V(0,0,0),We=50,$e=D(.03,-.02,Fe),et=.3,Ye=.012}else{const Fe=1.1+ie*1.4+le*.2,Qt=D(22,14,Ze(ie));ge=V(Math.cos(Fe)*Qt,D(5,2,ie),22+Math.sin(Fe)*Qt),ze=V(0,0,22),We=42,$e=.02,et=.14}return ge.x+=Ee($,.05,1.3),ge.y+=Ee($,.04,1.1),K.pos=ge,K.tgt=ze,K.fov=We,K.roll=$e+Ee($,.004),K.zoom=Ye,K.sharp=et,K.k=ne,K.lt=Se,K}function Le($,K,ne){const Se=ne.k,ie=ne.lt;M.uTime.value=$,M.uScan.value=Se===0?ie*7-2:-9;let ge=0,ze=99;Se===3&&ie>1.1&&ie<4.9&&(ge=1,ze=ie<2.3?-60:D(-34,40,Ze((ie-2.3)/2.3))),M.uDead.value=ge,M.uRec.value=ze;const We=Math.floor($/2.5)%7,$e=(We*11+5)%64;T.uPath.value.set(0,Math.floor($e/16),Math.floor($e/4),$e),T.uHead.value=Se===1?Ze(ie/3.4)*3.6:3.6,P.visible=L.visible=Se===4,P.rotation.y=$*.25,P.rotation.x=$*.1,Z.forEach((Ye,et)=>{Ye.rotation.x=Math.PI/2+.5*Math.sin($*.4+et*2),Ye.rotation.y=$*(.3+et*.2)*(et%2?-1:1)}),j.opacity=.7+.3*Math.sin($*3),Y.uScale.value=t.rt.height*.5/Math.tan(je.degToRad(K.fov)/2)*.11}return{scene:e,cam:t.cam,rt:t.rt,setLook($,K,ne){le=ne%3},render($,K,ne,Se){return t.frame(me,Le,$,K,ne,Se,null)},warm(){r.compile(e,t.cam)}}}),Mt=5,Be=2.5,uo=2.6,hi=70,fi=16,vi=new WeakMap,Ho=kt(vi,r=>{const e=new Je,t=new U(.016,.014,.014);e.background=t;const n=zt(r,e),s=Pt(31337),o=ds(14e3,t,.0125),{add:i}=o;i(0,-.25,-90,140,.5,260,.03,.03,.035);for(let p=-6;p<=6;p++){const h=p*Mt+Mt/2;i(h,.01,-90,.12,.02,260,1.4,1.1,.3,0);for(let M=10;M>-200;M-=14)i(h,9.5,M,.3,.12,5,2.4,2.1,1.7,0)}const a=[];for(let p=-6;p<=6;p++){const h=p*Mt;for(let M=0;M<hi;M++){const H=fi-M*uo;for(const W of[-.62,.62])i(h+W,3,H,.1,6.2,.1,.05,.1,.2);for(let W=0;W<4;W++){const w=.35+W*1.55;i(h,w,H-uo/2,1.45,.09,.09,.55,.2,.04),i(h,w,H,1.4,.05,uo,.06,.07,.09);const C=s()<.82?2:1;for(let z=0;z<C;z++){const F=.7+s()*.4,S=.5+s()*.7,T=.8+s()*.3,b=.7+s()*.6,G=s()<.2;a.push(i(h+(s()-.5)*.15,w+.05+S/2,H+(z?.62:-.62)+(s()-.5)*.2,F,S,T,.26*b,.18*b,.11*b,G?1:s()<.3?.35:0))}}}}i(Be,.45,-90,1.2,.18,260,.05,.06,.08,.3);const l=[];for(let p=0;p<60;p++)l.push({i:i(Be,.8,0,.7,.5,.7,.34,.22,.12,.9),off:p*4.3,s:.5+s()*.5});const f=[];for(let p=-10;p>-200;p-=38)i(Be-.85,1.4,p,.1,2.8,.1,.2,.25,.3),i(Be+.85,1.4,p,.1,2.8,.1,.2,.25,.3),i(Be,2.8,p,1.8,.1,.1,.2,.25,.3,1),f.push({i:i(Be,1,p,1.6,.04,.04,4,.25,.15),z:p});const c=[];for(let p=0;p<10;p++){const h=(Math.floor(s()*12)-6)*Mt+Mt/2+(s()-.5)*.4;if(Math.abs(h-Be)<.5)continue;const M=s()<.5?1:-1,H=3+s()*4,W=i(h,.8,0,1,1.3,1.9,.12,.13,.15,0),w=i(h-.35,.9,0,.18,.12,.05,5,4.6,3.6),C=i(h+.35,.9,0,.18,.12,.05,5,4.6,3.6);c.push({x:h,dir:M,sp:H,body:W,l1:w,l2:C,ph:s()*200})}o.done(),e.add(o.mesh);function m(p,h){const{k:M,lt:H,u:W}=Ft(p);let w,C,z,F=0,S=0,T=.2;if(M===0){const b=D(10,-92,W);w=V(Be+.25*Math.sin(p*.8),1.5,b),C=V(Be,1.9+1.5*W,b-40),z=64,F=.02*Math.sin(p*.6),S=.055}else if(M===1){const b=Ne(W);w=V(D(-12,14,b),D(15,12,b),D(-70,-150,W)),C=V(D(-2,8,b),2,w.z-22),z=52,F=D(.05,-.04,b),S=.02,T=.25}else if(M===2){const b=D(-20,-105,W);w=V(Be+1.5,1.05,b),C=V(Be-.2,.9,b-7),z=46,F=-.03,T=.12,S=.02}else if(M===3){const b=Ne(W);w=V(Be-.5,D(.7,15,b),-125),C=V(Mt+.7,D(1.8,11,b),-134-6*W),z=52,F=D(.06,-.05,b)}else{const b=Ne(W);w=V(Be,D(3,16,b),D(-70,20,b)),C=V(Be,D(3,1,b),-150),z=D(56,46,b),F=D(.03,-.02,b),S=.015,T=.28}return w.x+=Ee(p,.05,1.3),w.y+=Ee(p,.035,1.1),h.pos=w,h.tgt=C,h.fov=z,h.roll=F+Ee(p,.004),h.zoom=S,h.sharp=T,h.k=M,h.lt=H,h}function x(p){o.mat.uniforms.uTime.value=p;for(const h of l){const M=-((h.off+p*6.5)%250)+20;o.move(h.i,Be+Math.sin(h.off)*.08,.8+.25*h.s-.25,M,.55+.25*h.s,.35+.35*h.s,.6+.3*h.s)}for(const h of f)o.move(h.i,Be,.7+1.6*Math.abs(Math.sin(p*1.7+h.z)),h.z,1.6,.04,.04);for(const h of c){const M=-((h.ph+p*h.sp*h.dir)%230+230)%230+20;o.move(h.body,h.x,.8,M,1,1.3,1.9),o.move(h.l1,h.x-.35,.95,M+(h.dir>0?-.96:.96),.18,.12,.05),o.move(h.l2,h.x+.35,.95,M+(h.dir>0?-.96:.96),.18,.12,.05)}}return{scene:e,cam:n.cam,rt:n.rt,setLook(p){const h=new U(p),M={};h.getHSL(M),o.mat.uniforms.uEdge.value.setHSL(M.h,.75,.55,De)},render(p,h,M,H){return n.frame(m,x,p,h,M,H,null)},warm(){r.compile(e,n.cam)}}});function di(r){const e=`${r.id||""} ${r.title||""}`.toLowerCase();if(/\bstockroom\b/.test(e))return Ho;if(/\bthesagra\b/.test(e))return Go;const t=`${r.title} ${r.subtitle||""} ${r.overview||""} ${(r.tech||[]).join(" ")}`.toLowerCase();return/rally|racing|\bcar\b|driv|vehicle|automotive/.test(t)?us:/stockroom|inventory|warehouse|purchase order|supplier|stock movement/.test(t)?Ho:/thesagra|database engine|storage engine|write-ahead|\bwal\b|sql parser/.test(t)?Go:/mnemosyne|local-first|second brain|personal knowledge|knowledge graph/.test(t)?Js:/chat|messag|socket|conversation|real-?time|presence|social/.test(t)?Gs:/graph|knowledge|\bnotes?\b|vector|embedding|semantic|retriev|search|memory|network/.test(t)?bs:Is}const pt='"Chakra Petch","Space Grotesk","JetBrains Mono",Menlo,Consolas,monospace',bt='"JetBrains Mono","SF Mono",Menlo,Consolas,"Courier New",monospace',pi=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uScene, uText;
  uniform float uAspect, uTime, uLt, uShot, uFlash, uZoom, uSharp, uLinear;
  uniform vec2 uBlur;
  uniform vec3 uSun, uC1, uC2;

  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  vec3 S(vec2 p) { return texture2D(uScene, clamp(p, 0.001, 0.999)).rgb; }
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

  void main() {
    vec2 uv01 = vUv;
    vec2 c = uv01 - 0.5;
    vec2 ca = c * vec2(uAspect, 1.0);
    float r = length(ca);
    // lens barrel
    vec2 uv = 0.5 + c * (1.0 + 0.035 * dot(ca, ca));

    // motion blur: the camera's own movement (strong away from the subject) plus a speed zoom
    float mask = smoothstep(uSharp, uSharp + 0.38, r);
    vec2 step1 = (uBlur * mask - c * uZoom * smoothstep(0.08, 0.7, r)) / 10.0;
    float fr = 0.0035 + 0.007 * r;                               // chromatic fringe grows to the edges
    vec3 acc = vec3(0.0);
    for (int i = 0; i < 10; i++) {
      vec2 p = uv + step1 * (float(i) - 4.5);
      acc.r += S(p + c * fr).r;
      acc.g += S(p).g;
      acc.b += S(p - c * fr).b;
    }
    vec3 col = acc / 10.0;

    // bloom: a wide spiral of the over-bright parts
    vec3 glow = vec3(0.0);
    for (int i = 0; i < 14; i++) {
      float fi = float(i);
      float ang = fi * 2.39996;
      float rad = 0.004 + 0.075 * sqrt((fi + 0.5) / 14.0);
      vec3 s = S(uv + vec2(cos(ang) / uAspect, sin(ang)) * rad);
      glow += max(s - 0.85, 0.0) * (1.0 - 0.5 * rad / 0.08);
    }
    col += glow / 14.0 * 1.25 * vec3(1.0, 0.82, 0.66);

    // the sun: soft halo, a long anamorphic streak and two ghosts, hidden when something covers it
    float occ = 1.0 - smoothstep(2.0, 6.0, luma(S(uSun.xy))) * 0.0;
    float sunSee = uSun.z * smoothstep(0.7, 3.0, luma(S(clamp(uSun.xy, 0.02, 0.98))));
    if (sunSee > 0.001) {
      vec2 d = uv01 - uSun.xy; d.x *= uAspect;
      float halo = exp(-length(d) * 5.5) * 0.35 + exp(-length(d) * 22.0) * 0.5;
      float streak = exp(-abs(d.y) * 70.0) * exp(-abs(d.x) * 2.4) * 0.5;
      vec3 tint = vec3(1.0, 0.6, 0.32);
      col += tint * (halo + streak * vec3(0.85, 0.9, 1.25)) * sunSee * 0.55;
      for (int g = 0; g < 2; g++) {
        vec2 gp = uSun.xy + (vec2(0.5) - uSun.xy) * (g == 0 ? 1.45 : 2.1);
        vec2 gd = uv01 - gp; gd.x *= uAspect;
        col += (g == 0 ? vec3(0.35, 0.5, 0.7) : vec3(0.7, 0.4, 0.25)) * smoothstep(0.07, 0.0, length(gd)) * sunSee * 0.09;
      }
    }

    col *= 1.55 * (1.0 + uFlash * 1.4);
    // filmic curve, then teal in the shadows and amber in the lights
    col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
    float L = luma(col);
    col *= mix(vec3(0.9, 1.0, 1.1), vec3(1.07, 1.0, 0.9), smoothstep(0.08, 0.7, L));
    col = mix(vec3(L), col, 1.08);
    col = pow(max(col, 0.0), vec3(1.06)) * 1.03;
    col *= 1.0 - 0.62 * pow(length(uv01 - 0.5) * 1.42, 2.2);

    // title cards: they belong to shots 0, 1, 3 and 4
    float T = uTime;
    int k = int(uShot + 0.5);
    int blk = k == 0 ? 0 : (k == 1 ? 1 : (k == 3 ? 2 : (k == 4 ? 3 : -1)));
    if (blk >= 0) {
      float tin = smoothstep(0.25, 0.9, uLt);
      float tout = 1.0 - smoothstep(5.0 - 1.5, 5.0 - 0.9, uLt);
      float a = tin * tout;
      if (a > 0.002) {
        // a soft dark pool behind the type so it reads over bright sky and dust
        vec2 sc = blk == 0 ? vec2(0.3, 0.26) : vec2(0.5, 0.5);
        vec2 sd = (uv01 - sc) * vec2(blk == 0 ? 1.0 : 0.8, blk == 0 ? 1.7 : 1.3);
        col *= 1.0 - 0.5 * a * (1.0 - smoothstep(0.0, 0.62, length(sd)));
        vec2 tuv = uv01;
        float row = floor(tuv.y * 50.0);
        float jit = (1.0 - tin);
        tuv.x += (h21(vec2(row, floor(T * 20.0))) - 0.5) * 0.06 * jit * jit;
        float off = 0.002 + 0.022 * jit;
        vec2 base = vec2(tuv.x, (3.0 - float(blk) + tuv.y) / 4.0);
        vec4 sr = texture2D(uText, base + vec2(off, 0.0));
        vec4 sg = texture2D(uText, base);
        vec4 sb = texture2D(uText, base - vec2(off, 0.0));
        vec3 tc = vec3(sr.r * sr.a, sg.g * sg.a, sb.b * sb.a);
        col = col * (1.0 - 0.55 * sg.a * a) + tc * a * 1.1;
      }
    }

    col += (h21(uv01 * vec2(1280.0, 800.0) + fract(T) * 91.0) - 0.5) * 0.05; // grain
    col = max(col, 0.0);
    if (uLinear > 0.5) col = pow(col, vec3(2.2));
    gl_FragColor = vec4(col, 1.0);
  }
`;function mi(r,e,t,n,s){const o=r.getContext("2d"),i=1280,a=800,l=s>>16&255,f=s>>8&255,c=s&255,m=w=>`rgba(${l},${f},${c},${w})`,x=w=>String(w).padStart(2,"0");o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,r.width,r.height);const p=(w,C,z)=>{const F=String(w).split(/\s+/).filter(Boolean),S=[];let T="";for(const b of F){const G=T?`${T} ${b}`:b;o.measureText(G).width>C&&T?(S.push(T),T=b):T=G}return T&&S.push(T),S.slice(0,z)},h=(w,C,z,F,S,T="left",b=0)=>{o.font=F,o.letterSpacing=`${b}px`,o.textAlign=T,o.fillStyle=S,o.fillText(w,C,z),o.letterSpacing="0px",o.textAlign="left"},M=String(e.title??"UNTITLED").toUpperCase(),H=String(e.subtitle||"").toUpperCase(),W=String(e.period||"").toUpperCase();{h(`PROJECT ${x(t+1)} — ${x(n)}`,96,120,`500 20px ${bt}`,m(1),"left",5),h(W,i-96,120,`500 20px ${bt}`,"rgba(225,235,242,0.8)","right",5),o.font=`500 104px ${pt}`,o.letterSpacing="3px";const C=p(M,1060,3),z=116,F=a-200-(C.length-1)*z;o.fillStyle=m(1),o.fillRect(96,F-108,120,3),C.forEach((S,T)=>h(S,96,0+F+T*z,`500 104px ${pt}`,"#ffffff","left",3))}{const w=a;h("A CASE STUDY",i/2,w+330,`500 20px ${bt}`,m(1),"center",12),o.font=`500 56px ${pt}`,o.letterSpacing="6px";const C=p(H||M,980,3);C.forEach((z,F)=>h(z,i/2,w+420+F*78,`500 56px ${pt}`,"#ffffff","center",6)),o.fillStyle=m(1),o.fillRect(i/2-50,w+420+(C.length-1)*78+50,100,3)}{const w=a*2;h("BUILT WITH",i/2,w+250,`500 20px ${bt}`,m(1),"center",12),(e.tech||[]).slice(0,5).forEach((C,z)=>{h(String(C).toUpperCase(),i/2,w+340+z*74,`500 52px ${pt}`,"#ffffff","center",10)})}{const w=a*3;h("CASE STUDY",i/2,w+330,`500 20px ${bt}`,m(1),"center",12),o.font=`500 64px ${pt}`,o.letterSpacing="5px";const C=p(M,1e3,3);C.forEach((z,F)=>h(z,i/2,w+420+F*82,`500 64px ${pt}`,"#ffffff","center",5)),h(W,i/2,w+420+(C.length-1)*82+76,`500 22px ${bt}`,m(1),"center",8)}}function gi(r){const e=new U(r),t={h:0,s:0,l:0};e.getHSL(t,De);const n=Math.min(1,Math.max(t.s,.65)),s=(i,a,l)=>new U().setHSL((i%1+1)%1,a,l,De),o=i=>{const a=new U().copy(i).convertLinearToSRGB();return new re(a.r,a.g,a.b)};return[o(s(t.h,n,.46)),o(s(t.h+.07,Math.min(1,n*.9),.62)),o(s(t.h+.52,.55,.66))]}function wi({renderer:r,project:e,index:t,total:n,accent:s,compact:o}){var u;const i=o?[384,448,512,576]:[448,576,704,832],a=i[3],l=Math.round(a/1.6);let f=a;const c=new mt(a,l,{type:gt,minFilter:ht,magFilter:ht,depthBuffer:!1,generateMipmaps:!1});c.texture.colorSpace=oo;const m=document.createElement("canvas");m.width=1280,m.height=3200;const x=new qt(m);x.colorSpace=oo,x.generateMipmaps=!1,x.minFilter=ht,x.magFilter=ht;const p=()=>{mi(m,e,t,n,s),x.needsUpdate=!0};p(),(u=document.fonts)!=null&&u.load&&Promise.all([document.fonts.load('500 40px "Chakra Petch"'),document.fonts.load('500 20px "JetBrains Mono"')]).then(p).catch(()=>{});const h=di(e);let M=null,H=!1,W=null,w=!1;const C=()=>M||(M=h(r)),[z,F]=gi(s),S=[...String(e.title||"")].reduce((g,A)=>g+A.charCodeAt(0),0),T=new de({uniforms:{uScene:{value:null},uText:{value:x},uAspect:{value:1.6},uTime:{value:0},uLt:{value:0},uShot:{value:0},uFlash:{value:0},uZoom:{value:0},uSharp:{value:.2},uLinear:{value:1},uBlur:{value:new we},uSun:{value:new re(.5,.5,0)},uC1:{value:z},uC2:{value:F}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:pi,depthTest:!1,depthWrite:!1}),b=new Je,G=new oa(-1,1,1,-1,0,1),Q=new ye(new He(2,2),T);Q.frustumCulled=!1,b.add(Q);const se=(g,A,d)=>{const _=f,y=Math.round(_/1.6),B=C();B.setLook(s,t+1,S+t*3|0);const P=B.render(g,_/y,_,y),q=T.uniforms;q.uTime.value=g,q.uLt.value=P.lt,q.uShot.value=P.k,q.uFlash.value=P.flash,q.uZoom.value=P.zoom,q.uSharp.value=P.sharp,q.uLinear.value=d?1:0,q.uBlur.value.copy(P.blur),q.uSun.value.copy(P.sun),q.uScene.value=B.rt.texture},N={texture:c.texture,t:0,acc:0,setQuality(g){const A=i[Math.max(0,Math.min(3,g|0))];A!==f&&(f=A,c.setSize(A,Math.round(A/1.6)))},get ready(){return H},warm(){return W||(W=new Promise(g=>setTimeout(g,0)).then(async()=>{var A;if(w)return;const g=C();(A=g.prep)==null||A.call(g);try{await Promise.all([r.compileAsync(g.scene,g.cam),r.compileAsync(b,G)])}catch{}w||(N.update(0,!0),H=!0)}),W)},setSig(){},reset(g=0){N.t=g,N.update(0,!0)},update(g,A){if(N.t+=g,N.acc+=g,!A&&N.acc<1/30)return;N.acc=0,se(N.t,r,!0);const d=r.getRenderTarget();r.setRenderTarget(c),r.render(b,G),r.setRenderTarget(d)},debugRender(g,A){se(g,A,!1),A.setRenderTarget(null),A.render(b,G)},dispose(){c.dispose(),x.dispose(),T.dispose(),Q.geometry.dispose(),w=!0,M==null||M.release()}};return N}function xi(r,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=r.getIndex(),s=r.getAttribute("position"),o=n?n.count:s.count;let i=0;const a=Object.keys(r.attributes),l={},f={},c=[],m=["getX","getY","getZ","getW"],x=["setX","setY","setZ","setW"];for(let w=0,C=a.length;w<C;w++){const z=a[w],F=r.attributes[z];l[z]=new F.constructor(new F.array.constructor(F.count*F.itemSize),F.itemSize,F.normalized);const S=r.morphAttributes[z];S&&(f[z]||(f[z]=[]),S.forEach((T,b)=>{const G=new T.array.constructor(T.count*T.itemSize);f[z][b]=new T.constructor(G,T.itemSize,T.normalized)}))}const p=e*.5,h=Math.log10(1/e),M=Math.pow(10,h),H=p*M;for(let w=0;w<o;w++){const C=n?n.getX(w):w;let z="";for(let F=0,S=a.length;F<S;F++){const T=a[F],b=r.getAttribute(T),G=b.itemSize;for(let Q=0;Q<G;Q++)z+=`${Math.trunc(b[m[Q]](C)*M+H)},`}if(z in t)c.push(t[z]);else{for(let F=0,S=a.length;F<S;F++){const T=a[F],b=r.getAttribute(T),G=r.morphAttributes[T],Q=b.itemSize,se=l[T],N=f[T];for(let u=0;u<Q;u++){const g=m[u],A=x[u];if(se[A](i,b[g](C)),G)for(let d=0,_=G.length;d<_;d++)N[d][A](i,G[d][g](C))}}t[z]=i,c.push(i),i++}}const W=r.clone();for(const w in r.attributes){const C=l[w];if(W.setAttribute(w,new C.constructor(C.array.slice(0,i*C.itemSize),C.itemSize,C.normalized)),w in f)for(let z=0;z<f[w].length;z++){const F=f[w][z];W.morphAttributes[w][z]=new F.constructor(F.array.slice(0,i*F.itemSize),F.itemSize,F.normalized)}}return W.setIndex(c),W}const ct=r=>Math.max(0,Math.min(1,r)),at=(r,e,t)=>{const n=ct((t-r)/(e-r));return n*n*(3-2*n)},$o=1.6,qo=17,Qo=54,Et=-66,jo=48,yi=3.4,ho=.72,Yo=[4182212,16734799,14723168,9075711,7332032,15757232],Mi=[{title:"Project one",subtitle:"Selected work",period:"2025",tech:["THREE.JS"],progress:.34},{title:"Project two",subtitle:"Selected work",period:"2025",tech:["NODE"],progress:.7}],lt=(r,e,t)=>{const n=Math.sin(r*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)},fo=(r,e,t)=>{const n=Math.floor(r),s=Math.floor(e),o=Math.floor(t),i=r-n,a=e-s,l=t-o,f=i*i*(3-2*i),c=a*a*(3-2*a),m=l*l*(3-2*l),x=(p,h,M)=>p+(h-p)*M;return x(x(x(lt(n,s,o),lt(n+1,s,o),f),x(lt(n,s+1,o),lt(n+1,s+1,o),f),c),x(x(lt(n,s,o+1),lt(n+1,s,o+1),f),x(lt(n,s+1,o+1),lt(n+1,s+1,o+1),f),c),m)},Jt=(r,e,t)=>fo(r,e,t)*.55+fo(r*2.1,e*2.1,t*2.1)*.28+fo(r*4.3,e*4.3,t*4.3)*.17,Mo=r=>Math.sin(r*.13)*.7+Math.sin(r*.31+2)*.25,bo=r=>Math.cos(r*.11)*.7+Math.cos(r*.27)*.25,va=3.7,da=1.4,Xo=r=>{const e=Math.sin(r*12.9898+4.1)*43758.5453;return e-Math.floor(e)},Nt=r=>{const e=r/va,t=e-Math.floor(e),n=(i,a,l)=>{const f=Math.min(1,Math.max(0,(l-i)/(a-i)));return f*f*(3-2*f)},s=n(0,.11,t)*(1-n(.89,1,t)),o=.07*(Math.exp(-Math.pow((t-.26)/.05,2))+Math.exp(-Math.pow((t-.74)/.05,2)));return da*(1+.95*s+o)*(1+.08*Math.sin(e*1.9)+.04*Math.sin(e*5.3+1))},vo=(r,e)=>{const t=r/va,n=t-Math.floor(t),s=Math.floor(t),o=Math.sin(Math.PI*n),i=1+.05*Math.sin(e*5+r*.9)+.03*Math.sin(e*3-r*1.7),a=(Jt(Math.cos(e)*1.6+5.2,r*.6,Math.sin(e)*1.6-2)-.45)*.55,l=s*2.39+Xo(s)*1.2,f=(Math.pow(Math.abs(Math.cos(e-l)),12)*(.5+.6*Xo(s+7))+Math.pow(Math.abs(Math.sin(e-l)),14)*.2)*o*o*.8,c=(Jt(Math.cos(e)*5+1.3,r*2.2,Math.sin(e)*5+9.1)-.45)*.14+(Jt(Math.cos(e)*11+3.7,r*5,Math.sin(e)*11-6.2)-.45)*.07,m=(H,W,w)=>{const C=Math.min(1,Math.max(0,(w-H)/(W-H)));return C*C*(3-2*C)},x=m(0,.11,n)*(1-m(.89,1,n)),p=((e-s*.55)/(Math.PI/3)%1+1)%1,h=1/Math.cos((p-.5)*(Math.PI/3)),M=Math.pow(Math.abs(Math.sin(e*9+s)),3)*.07*x;return Nt(r)*i*(1+(h-1)*.62*x)+(a*.7+f+c+M)*da*.9},Ko=[...Array.from({length:5},(r,e)=>({phase:e/5*Math.PI*2,twist:.36,rel:.97,off:.12,amp:.22,freq:.23,seed:e,thick:.2,thickAmp:.15})),...Array.from({length:3},(r,e)=>({phase:e/3*Math.PI*2+.5,twist:-.52,rel:1,off:.6,amp:.4,freq:.17,seed:e+8,thick:.075,thickAmp:.045})),...Array.from({length:3},(r,e)=>({phase:e/3*Math.PI*2+1.1,twist:.8,rel:1,off:1,amp:.5,freq:.13,seed:e+14,thick:.02,thickAmp:.01}))],bi=(r,e)=>e*r.twist+r.phase+.5*Math.sin(e*.11+r.seed*1.3),Si=(r,e)=>Nt(e)*r.rel+r.off+r.amp*Math.sin(e*r.freq+r.seed*1.9)+.1*Math.sin(e*.9+r.seed),Ti=(r,e,t)=>{const n=bi(r,e),s=Si(r,e);return t.set(Mo(e)+Math.cos(n)*s,e,bo(e)+Math.sin(n)*s)};function eo(r){let e=r>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function _i(){const r=new Je;r.background=new U(66052);const e=(t,n,s,o,i,a,l)=>{const f=new ye(new He(s,o),new Ke({color:new U(t).multiplyScalar(n),side:it}));f.position.set(i,a,l),f.lookAt(0,0,0),r.add(f)};return e(5219256,4.5,16,3,-15,6,7),e(11031962,2.2,3,20,16,2,-4),e(5918656,4,22,3,0,13,-14),e(9071184,2,12,2.5,8,-11,12),e(13162728,6,3,15,-6,3,16),r}function Zo(r){return window.requestIdleCallback?{kind:"idle",id:window.requestIdleCallback(r,{timeout:1200})}:{kind:"timeout",id:window.setTimeout(r,80)}}function Ci(r){var e;r&&(r.kind==="idle"?(e=window.cancelIdleCallback)==null||e.call(window,r.id):clearTimeout(r.id))}const Ai=[5205984,9398992,13594536,4568485,7520899,12175064].map(r=>new U(r)),Pi=`
  uniform float uTime;
  uniform float uPx;
  attribute float aSize;
  attribute float aSeed;
  attribute vec3 aColor;
  varying vec3 vC;
  varying float vA;
  void main() {
    vec3 p = position;
    p.x += sin(uTime * 0.17 + aSeed * 31.0) * 0.12;
    p.z += cos(uTime * 0.15 + aSeed * 17.0) * 0.12;
    p.y += sin(uTime * 0.3 + aSeed * 40.0) * 0.14;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = max(1.0, uPx * aSize * (26.0 / -mv.z));
    vC = aColor;
    vA = 0.55 + 0.45 * fract(aSeed * 13.7);
  }
`,zi=`
  uniform float uFade;
  varying vec3 vC;
  varying float vA;
  void main() {
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(c, c);
    if (r2 > 1.0) discard;
    vec3 n = vec3(c.x, -c.y, sqrt(1.0 - r2));
    vec3 L = normalize(vec3(-0.4, 0.6, 0.7));
    float diff = clamp(dot(n, L), 0.0, 1.0);
    float spec = pow(clamp(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 24.0);
    vec3 col = vC * (0.32 + 0.8 * diff) + vec3(1.0) * spec * 0.45;
    gl_FragColor = vec4(col, vA * uFade * smoothstep(1.0, 0.82, sqrt(r2)));
  }
`,po=-50,Jo=28,ea=[15915432,15915432,12576498,12576498,12576498].map(r=>new U(r)),Fi=`
  uniform float uTime;
  uniform float uPx;
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vC;
  varying float vA;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uPx * aSize * (26.0 / -mv.z);
    float tw = 0.6 + 0.4 * sin(uTime * (0.8 + fract(aPhase * 7.0)) + aPhase * 6.2832);
    float edge = smoothstep(-50.0, -42.0, position.y) * smoothstep(28.0, 20.0, position.y);
    vC = aColor;
    vA = tw * edge;
  }
`,ki=`
  uniform float uFade;
  varying vec3 vC;
  varying float vA;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float halo = smoothstep(0.5, 0.0, d);
    vec3 col = vC * (0.9 + 1.1 * smoothstep(0.16, 0.0, d));
    gl_FragColor = vec4(col, halo * halo * vA * uFade);
  }
`;function mo(r,e,t){const n=-r/2,s=-e/2,o=new ra;return o.moveTo(n+t,s),o.lineTo(n+r-t,s),o.lineTo(n+r,s+t),o.lineTo(n+r,s+e-t),o.lineTo(n+r-t,s+e),o.lineTo(n+t,s+e),o.lineTo(n,s+e-t),o.lineTo(n,s+t),o.closePath(),o}function Di(r,e,t,n){const s=String(e).split(" "),o=[];let i="";for(const a of s){const l=i?`${i} ${a}`:a;r.measureText(l).width>t&&i?(o.push(i),i=a):i=l}return i&&o.push(i),o.length>n&&(o.length=n,o[n-1]=o[n-1].replace(/.{0,2}$/,"…")),o}const ta='"Chakra Petch","Space Grotesk","JetBrains Mono",Menlo,Consolas,monospace',go='"JetBrains Mono","SF Mono",Menlo,Consolas,"Courier New",monospace',Ri=r=>[r>>16&255,r>>8&255,r&255];function Ii(r,e,t,n,s,o){r.beginPath(),r.moveTo(e+o,t),r.arcTo(e+n,t,e+n,t+s,o),r.arcTo(e+n,t+s,e,t+s,o),r.arcTo(e,t+s,e,t,o),r.arcTo(e,t,e+n,t,o),r.closePath()}function pa(r,e,t,n,s){const o=r.width,i=r.height,a=r.getContext("2d"),[l,f,c]=Ri(s),m=u=>`rgba(${l},${f},${c},${u})`,x=u=>String(u).padStart(2,"0"),p=eo(t*977+13),h=80;a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,o,i),a.textAlign="left",a.textBaseline="alphabetic",a.shadowBlur=0,a.letterSpacing="0px";const M=a.createLinearGradient(0,0,o,i);M.addColorStop(0,"#060a10"),M.addColorStop(1,"#0c141b"),a.fillStyle=M,a.fillRect(0,0,o,i);const H=a.createRadialGradient(o*.86,i*.1,0,o*.86,i*.1,780);H.addColorStop(0,m(.5)),H.addColorStop(1,m(0)),a.fillStyle=H,a.fillRect(0,0,o,i);const W=a.createRadialGradient(o*.05,i,0,o*.05,i,640);W.addColorStop(0,m(.3)),W.addColorStop(1,m(0)),a.fillStyle=W,a.fillRect(0,0,o,i),a.fillStyle=m(.14),a.fillRect(0,0,o,i);const w=o*.8;for(let u=0;u<5;u+=1){const g=a.createLinearGradient(0,0,0,i),A=.3-u*.04;g.addColorStop(0,m(0)),g.addColorStop(.3,m(A)),g.addColorStop(.72,m(A)),g.addColorStop(1,m(0)),a.strokeStyle=g,a.lineWidth=u<3?2.2:1.1,a.beginPath();for(let d=-10;d<=i+10;d+=5){const _=(92+u*16)*(.55+.45*Math.sin(d*.004+u)),y=w+Math.sin(d*.0105+u*1.37+t*.9)*_;d===-10?a.moveTo(y,d):a.lineTo(y,d)}a.stroke()}a.strokeStyle="rgba(255,255,255,0.07)",a.lineWidth=1,a.beginPath(),a.moveTo(w,0),a.lineTo(w,i),a.stroke();for(let u=0;u<2600;u+=1)a.fillStyle=p()<.5?"rgba(255,255,255,0.035)":m(.06),a.fillRect(p()*o,p()*i,1.2,1.2);a.font=`500 300px ${ta}`,a.textAlign="right",a.lineWidth=1.5,a.strokeStyle=m(.16),a.strokeText(x(t+1),o-64,i-86),a.textAlign="left",a.font=`500 19px ${go}`,a.letterSpacing="3px",a.fillStyle=m(.95),a.fillText(`PROJECT ${x(t+1)} — ${x(n)}`,h,92),a.fillStyle="#7f93a0",a.textAlign="right",a.fillText(String(e.period||"").toUpperCase(),o-h,92),a.textAlign="left",a.strokeStyle="rgba(255,255,255,0.12)",a.lineWidth=1,a.beginPath(),a.moveTo(h,118),a.lineTo(o-h,118),a.stroke(),a.strokeStyle=m(.95),a.lineWidth=2,a.beginPath(),a.moveTo(h,118),a.lineTo(h+120,118),a.stroke(),a.font=`500 74px ${ta}`,a.letterSpacing="1.5px";const C=String(e.title??e.label??"UNTITLED").toUpperCase(),z=Di(a,C,800,3),F=88,S=270;a.fillStyle="#f2f7fa",a.shadowColor=m(.45),a.shadowBlur=24,z.forEach((u,g)=>a.fillText(u,h,S+g*F)),a.shadowBlur=0;const T=S+(z.length-1)*F+62;a.fillStyle=m(.95),a.fillRect(h,T-7,36,2),a.font=`500 21px ${go}`,a.letterSpacing="2.5px",a.fillStyle="#93a7b4",a.fillText(So(a,String(e.subtitle||"").toUpperCase(),760),h+56,T),a.font=`600 15px ${go}`,a.letterSpacing="1.5px";let b=h;const G=i-128;for(const u of(e.tech||[]).slice(0,6)){const g=String(u).toUpperCase(),A=a.measureText(g).width+32;if(b+A>o-300)break;Ii(a,b,G,A,38,19),a.fillStyle=m(.1),a.fill(),a.strokeStyle=m(.5),a.lineWidth=1.5,a.stroke(),a.fillStyle="#dbe6ec",a.fillText(g,b+16,G+25),b+=A+10}a.letterSpacing="0px";const Q=a.createLinearGradient(h,0,o-h,0);Q.addColorStop(0,m(.9)),Q.addColorStop(.55,m(.12)),Q.addColorStop(1,m(0)),a.fillStyle=Q,a.fillRect(h,i-58,o-2*h,2),a.strokeStyle=m(.85),a.lineWidth=2;const se=30,N=34;[[N,N,1,1],[o-N,N,-1,1],[N,i-N,1,-1],[o-N,i-N,-1,-1]].forEach(([u,g,A,d])=>{a.beginPath(),a.moveTo(u,g+d*se),a.lineTo(u,g),a.lineTo(u+A*se,g),a.stroke()})}function Ei(r,e,t,n){const s=document.createElement("canvas");s.width=1280,s.height=800,pa(s,r,e,t,n);const o=new qt(s);return o.colorSpace=De,o.anisotropy=8,o}function So(r,e,t){let n=String(e);if(r.measureText(n).width<=t)return n;for(;n.length>1&&r.measureText(`${n}…`).width>t;)n=n.slice(0,-1);return`${n}…`}function Li(r,e,t,n,s,o){const i=r.width,a=r.height,l=r.getContext("2d"),f=`#${s.toString(16).padStart(6,"0")}`,c='"JetBrains Mono","SF Mono",Menlo,Consolas,"Courier New",monospace',m=S=>String(S).padStart(2,"0");l.textAlign="left",l.textBaseline="alphabetic",l.clearRect(0,0,i,a);const x=l.createLinearGradient(0,0,i,a);x.addColorStop(0,"#0a0e14"),x.addColorStop(1,"#10181d"),l.fillStyle=x,l.fillRect(0,0,i,a);const p=l.createRadialGradient(i*.8,a*.18,0,i*.8,a*.18,700);p.addColorStop(0,`${f}44`),p.addColorStop(1,"#00000000"),l.fillStyle=p,l.fillRect(0,0,i,a),l.strokeStyle="rgba(255,255,255,0.045)",l.lineWidth=1;for(let S=0;S<=i;S+=64)l.beginPath(),l.moveTo(S,0),l.lineTo(S,a),l.stroke();for(let S=0;S<=a;S+=64)l.beginPath(),l.moveTo(0,S),l.lineTo(i,S),l.stroke();l.fillStyle=f,l.font=`600 20px ${c}`,l.fillText(`CASE STUDY ${m(t+1)} / ${m(n)}`,80,96),l.fillStyle="#8f98a8",l.textAlign="right",l.fillText(`${m(o.beat)} / ${m(o.beats)}`,i-80,96),l.textAlign="left",l.fillStyle="#eef2f6",l.font=`700 30px ${c}`,l.fillText(String(o.section).toUpperCase(),80,158);const h=o.items||[],M=o.active??0,H=o.activeEnd??M;if(o.kind==="areas"){const S=Math.max(1,h.length),T=i/2,b=480,G=380,Q=200,se=h.map((N,u)=>{const g=-Math.PI/2+u/S*Math.PI*2;l.font=`600 19px ${c}`;const A=So(l,String(N).toUpperCase(),300),d=l.measureText(A).width+32,_=Math.max(80+d/2,Math.min(i-80-d/2,T+Math.cos(g)*G)),y=b+Math.sin(g)*Q;return{text:A,w:d,x:_,y}});se.forEach((N,u)=>{const g=u===M;l.strokeStyle=g?f:"rgba(255,255,255,0.14)",l.lineWidth=g?3:1.5,l.shadowColor=g?f:"transparent",l.shadowBlur=g?18:0,l.beginPath(),l.moveTo(T,b),l.lineTo(N.x,N.y),l.stroke(),l.shadowBlur=0}),l.fillStyle="#0b1016",l.strokeStyle=f,l.lineWidth=2.5,l.beginPath(),l.arc(T,b,46,0,Math.PI*2),l.fill(),l.stroke(),l.fillStyle=f,l.font=`700 17px ${c}`,l.textAlign="center",l.fillText("CORE",T,b+6),se.forEach((N,u)=>{const g=u===M;l.fillStyle="#0b1016",l.fillRect(N.x-N.w/2,N.y-22,N.w,44),g&&(l.fillStyle=`${f}33`,l.fillRect(N.x-N.w/2,N.y-22,N.w,44)),l.strokeStyle=g?f:"rgba(255,255,255,0.28)",l.lineWidth=g?3:1.5,l.shadowColor=g?f:"transparent",l.shadowBlur=g?22:0,l.strokeRect(N.x-N.w/2,N.y-22,N.w,44),l.shadowBlur=0,l.fillStyle=g?"#ffffff":"#8f98a8",l.font=`600 19px ${c}`,l.fillText(N.text,N.x,N.y+7)}),l.textAlign="left"}else{l.font=`700 340px ${c}`,l.lineWidth=2,l.strokeStyle=`${f}38`,l.strokeText(m(M+1),800,700);const S=7,T=Math.max(0,Math.min(M-1,Math.max(0,h.length-S)));for(let b=0;b<S&&T+b<h.length;b+=1){const G=T+b,Q=215+b*72,se=G>=M&&G<=H;se&&(l.fillStyle=`${f}22`,l.fillRect(80,Q,i-160,56),l.fillStyle=f,l.fillRect(80,Q,6,56)),l.fillStyle=se?f:"#566070",l.font=`600 22px ${c}`,l.fillText(m(G+1),108,Q+36),l.fillStyle=se?"#eef2f6":"#6c7686",l.font=`${se?600:500} 20px ${c}`,l.fillText(So(l,String(h[G]).toUpperCase(),900),176,Q+35),se&&(l.fillStyle=f,l.textAlign="right",l.font=`700 24px ${c}`,l.fillText(o.symbol||">",i-108,Q+36),l.textAlign="left")}}const W=Math.max(1,h.length),w=8,C=(i-160-w*(W-1))/W;for(let S=0;S<W;S+=1)l.fillStyle=S<=H?f:"rgba(255,255,255,0.14)",l.fillRect(80+S*(C+w),a-70,C,6);l.strokeStyle=f,l.lineWidth=3;const z=34,F=30;[[F,F,1,1],[i-F,F,-1,1],[F,a-F,1,-1],[i-F,a-F,-1,-1]].forEach(([S,T,b,G])=>{l.beginPath(),l.moveTo(S,T+G*z),l.lineTo(S,T),l.lineTo(S+b*z,T),l.stroke()})}function Ui(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,256,256);const n=t.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);n.addColorStop(0,"#ffffff"),n.addColorStop(.3,"#8a8a8a"),n.addColorStop(.65,"#1c1c1c"),n.addColorStop(1,"#000000"),t.fillStyle=n,t.fillRect(0,0,256,256);const s=new qt(e);return s.colorSpace=De,s}const Bt=24,zo=`
  #define TRAIL_N ${Bt}
  uniform vec3 uTrail[TRAIL_N];   // xy = uv on the card, z = strength 0..1
  uniform float uAspect;
  uniform float uOn;              // 0 while the cursor has left no trail: the field costs nothing
  float fHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float fNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(fHash(i), fHash(i + vec2(1.0, 0.0)), f.x), mix(fHash(i + vec2(0.0, 1.0)), fHash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  // x: strength 0..1, yz: summed push direction (away from the path)
  vec3 flowField(vec2 uv) {
    if (uOn < 0.5) return vec3(0.0);
    float f = 0.0;
    vec2 dv = vec2(0.0);
    for (int i = 0; i < TRAIL_N; i++) {
      vec3 tr = uTrail[i];
      vec2 d = (uv - tr.xy) * vec2(uAspect, 1.0);
      float w = tr.z * exp(-dot(d, d) * 70.0);
      f += w;
      dv += d * w;
    }
    return vec3(1.0 - exp(-f * 1.4), dv);
  }
`,Wi=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Bi=zo+`
  uniform sampler2D uMap;
  uniform vec3 uAccent;
  uniform float uTime;
  uniform float uVel;
  uniform float uHover;
  uniform float uReveal;
  uniform float uGlitch;
  uniform float uFocus;
  uniform float uDissolve;
  uniform float uPart;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  void main() {
    vec2 uv = vUv;

    float row = floor(uv.y * 34.0 + floor(uTime * 8.0));
    float tear = step(0.965, hash(vec2(row, floor(uTime * 8.0)))) * uGlitch;
    uv.x += tear * 0.025;

    float calm = 1.0 - 0.85 * uFocus;
    float split = (0.0012 + uVel * 0.006 + uHover * 0.004 + uGlitch * 0.004) * calm;
    vec3 col;
    col.r = texture2D(uMap, uv + vec2(split, 0.0)).r;
    col.g = texture2D(uMap, uv).g;
    col.b = texture2D(uMap, uv - vec2(split, 0.0)).b;

    col *= 0.96 + 0.04 * calm * sin(uv.y * 900.0) + 0.04 * (1.0 - calm);
    col += (hash(uv * 900.0 + uTime) - 0.5) * 0.016 * calm;

    // a bright scan sweep that crosses the glass while hovered
    float sweep = exp(-pow((fract(uTime * 0.35) - uv.y) * 14.0, 2.0));
    col += uAccent * 0.28 * uHover * sweep;

    vec2 e = abs(uv - 0.5) * 2.0;
    col *= 1.0 - 0.28 * smoothstep(0.55, 1.15, max(e.x, e.y));
    col *= mix(0.78, 1.12, uHover);
    col *= 1.0 + 0.12 * uFocus; // case-study panel: a touch brighter and crisp
    col = mix(col, col * 0.85 + uAccent * 0.18, uFocus * 0.45); // the panel takes a hint of the project's colour
    // a faint diagonal sheen drifting across the glass
    float band = abs(fract(vUv.x * 0.7 + vUv.y * 0.35 - uTime * 0.035) - 0.5);
    col += uAccent * 0.032 * smoothstep(0.05, 0.0, band);

    // while the panel flies in or out it breaks into square flecks, edges first
    vec2 cell = floor(vUv * vec2(56.0, 35.0));
    float order = hash(cell) * 0.65 + length(vUv - 0.5) * 0.7;
    float th = uDissolve * 1.35;
    float alive = step(th, order);
    col += uAccent * 1.5 * smoothstep(th + 0.14, th, order) * alive * smoothstep(0.0, 0.04, uDissolve);

    // once the panel is open, its pixels are carried by the particle layer instead (see _buildShed)
    float fm = flowField(vUv).x;
    float mg = fm * fm * (3.0 - 2.0 * fm);
    col += mix(uAccent, vec3(1.0), 0.4) * 0.3 * (4.0 * mg * (1.0 - mg)); // a faint glow along the melting edge
    gl_FragColor = vec4(col * uReveal, uReveal * alive * (1.0 - mg));
  }
`,Oi=zo+`
  uniform sampler2D uMap;
  uniform mat4 uCardMat;
  uniform vec3 uAccent;
  uniform vec3 uPlate;
  uniform float uTime;
  uniform float uK;
  uniform float uFade;
  uniform float uCell;
  attribute vec2 aUv;
  attribute float aSeed;
  varying vec3 vCol;
  varying float vA;
  varying float vM;
  void main() {
    vec3 fl = flowField(aUv);
    float s = fl.x;
    float mag = s * s * (3.0 - 2.0 * s);
    float sd = aSeed * 6.2831;
    float dl = length(fl.yz);
    vec2 dir = mix(vec2(cos(sd), sin(sd)), fl.yz / (dl + 1e-5), smoothstep(0.0, 0.05, dl));
    float sc = pow(fract(aSeed * 7.13), 2.2);
    vA = uFade * smoothstep(0.02, 0.3, mag) * (1.0 - 0.55 * mag) * (1.0 - 0.7 * sc * mag);
    if (vA < 0.004) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; vCol = vec3(0.0); vM = 0.0; return; }
    vec2 q = aUv * vec2(uAspect, 1.0);
    // a smooth, shared swirl: neighbours move together, so the flow looks like a fluid, not static
    vec2 n2 = vec2(fNoise(q * 2.2 + uTime * 0.18), fNoise(q * 2.2 - uTime * 0.15 + 9.0)) - 0.5;
    // a few particles travel far, most only a little: the cloud thins out smoothly instead of ending at an edge
    vec2 off = dir * mag * 0.45 + vec2(cos(sd), sin(sd)) * sc * mag * 1.7 + n2 * mag * 1.1;
    vec2 local0 = (aUv - 0.5) * vec2(6.6, 4.125);
    vec2 local = local0 + off;
    float lift = 0.03 + mag * (0.1 + sc * 1.1);
    vec4 mv = viewMatrix * (uCardMat * vec4(local, lift, 1.0));
    gl_Position = projectionMatrix * mv;
    float breathe = 0.95 + 0.05 * sin(uTime * 1.3 + aSeed * 40.0);
    gl_PointSize = max(1.4, uCell * 1.34 * breathe * (1.0 - 0.35 * mag) * (1.0 - 0.4 * sc * mag) * uK / -mv.z);

    // inside the art: the panel's own pixels. In the band round it: the glass frame, also made of beads.
    vec2 ex = abs(local0) - vec2(3.3, 2.0625);
    vec3 tex;
    float fa = 1.0;
    if (ex.x > 0.0 || ex.y > 0.0) {
      tex = uPlate * 1.05;
      fa = step(ex.x + ex.y, 0.67); // the plate's clipped corners
    } else {
      tex = texture2D(uMap, aUv).rgb;
      vec2 cr = vec2(3.3, 2.0625) - abs(local0);
      fa = step(0.4, cr.x + cr.y); // the card's clipped corners
      vec2 e = abs(aUv - 0.5) * 2.0;
      tex *= 1.0 - 0.28 * smoothstep(0.55, 1.15, max(e.x, e.y));
    }
    vCol = mix(tex * 1.45, tex * 1.15 + uAccent * 0.2, 0.45) * (1.0 + 0.3 * mag) + uAccent * 0.3 * mag * sc;
    vM = mag;
    vA *= fa;
  }
`,Ni=`
  varying vec3 vCol;
  varying float vA;
  varying float vM;
  void main() {
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(c, c);
    if (r2 > 1.0 || vA < 0.01) discard;
    vec3 n = vec3(c.x, -c.y, sqrt(1.0 - r2));
    vec3 L = normalize(vec3(-0.45, 0.6, 0.65));
    float diff = clamp(dot(n, L), 0.0, 1.0);
    float spec = pow(clamp(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 26.0);
    float w = mix(0.1, 0.65, vM);
    vec3 col = vCol * (1.0 - w + w * (0.35 + 0.95 * diff)) + vec3(0.8, 0.9, 1.0) * spec * w * 0.45;
    gl_FragColor = vec4(col, vA * smoothstep(1.0, 0.8, sqrt(r2)));
  }
`,Vi=`
  uniform float uTime;
  uniform float uProgress;
  uniform float uVel;
  uniform float uPx;
  attribute float aSeed;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    float range = 64.0;
    float rise = uTime * (0.2 + aSeed * 0.45) + uProgress * (14.0 + aSeed * 24.0);
    p.y = mod(p.y + 42.0 + rise, range) - 42.0;

    float a = uTime * 0.025 * (aSeed - 0.5) * 2.0;
    float s = sin(a), c = cos(a);
    p.xz = mat2(c, -s, s, c) * p.xz;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uPx * (0.7 + aSeed * 1.9) * (30.0 / -mv.z) * (1.0 + uVel * 1.6);

    vec3 warm = vec3(1.0, 0.66, 0.3);
    vec3 cool = vec3(0.38, 0.82, 0.92);
    vColor = mix(warm, cool, step(0.55, fract(aSeed * 7.31)));
    vAlpha = 0.25 + aSeed * 0.5;
  }
`,Gi=`
  uniform float uFade;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d) * vAlpha * uFade;
    gl_FragColor = vec4(vColor, a);
  }
`,Hi=`
  uniform float uTime;
  uniform float uPx;
  uniform float uReveal;
  uniform vec2 uTan;
  uniform vec2 uMouse;
  uniform vec2 uMouseVel;
  uniform vec2 uOrigin;
  uniform vec3 uColA;
  uniform vec3 uColB;
  uniform vec3 uColC;
  attribute vec2 aNdc;
  attribute float aDepth;
  attribute float aSize;
  attribute vec3 aRnd;
  varying vec3 vC;
  varying float vA;

  void main() {
    vec2 p = aNdc;
    // slow drift, so the field is never still
    p += 0.012 * vec2(sin(uTime * 0.23 + aRnd.y * 40.0), cos(uTime * 0.19 + aRnd.x * 35.0));

    // the pointer pushes particles away and drags them along its path
    vec2 asp = vec2(uTan.x / uTan.y, 1.0);
    vec2 d = (p - uMouse) * asp;
    float fall = exp(-dot(d, d) * 14.0);
    p += normalize(d + vec2(1e-4)) / asp * fall * (0.1 + 0.08 * aRnd.z);
    p += uMouseVel * fall * (0.3 + aRnd.x * 0.4);

    // burst from the panel (staggered per particle)
    float k = clamp(uReveal * 1.5 - aRnd.z * 0.5, 0.0, 1.0);
    k = 1.0 - pow(1.0 - k, 3.0);
    vec2 start = uOrigin + (aRnd.xy - 0.5) * 0.3;
    p = mix(start, p, k);

    vec3 v = vec3(p * uTan * aDepth, -aDepth);
    gl_Position = projectionMatrix * vec4(v, 1.0);
    gl_PointSize = uPx * aSize * (14.0 / aDepth) * (0.4 + 0.6 * k) * (1.0 + 0.5 * fall);

    float pick = fract(aRnd.x * 13.7);
    vec3 col = pick < 0.46 ? uColA
             : pick < 0.78 ? uColB
             : pick < 0.88 ? uColC
             : pick < 0.95 ? vec3(0.006, 0.006, 0.008)
             : vec3(0.32, 0.33, 0.36) * (0.5 + 0.5 * aRnd.y);
    vC = col * (0.85 + 0.3 * aRnd.y);
    vA = k * (0.45 + 0.5 * fract(aRnd.y * 9.1));
  }
`,$i=`
  varying vec3 vC;
  varying float vA;
  void main() {
    vec2 p = abs(gl_PointCoord - 0.5);
    float h = max(p.x * 0.8660254 + p.y * 0.5, p.y); // regular hexagon
    if (h > 0.433) discard;
    gl_FragColor = vec4(vC, smoothstep(0.433, 0.34, h) * vA);
  }
`,qi={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVel:{value:0},uGrain:{value:.028},uAberration:{value:6e-4},uIntro:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVel;
    uniform float uGrain;
    uniform float uAberration;
    uniform float uIntro;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec2 dir = vUv - 0.5;
      float dist = dot(dir, dir);
      float ca = uAberration + uVel * 0.0035 * (0.4 + dist * 2.0);
      // intro: a soft iris opens from the centre of the strand
      float r = length(dir * vec2(1.6, 1.0));
      float open = uIntro * 1.55;
      float iris = smoothstep(open - 0.42, open, r + hash(vUv * 40.0) * 0.015);
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + dir * ca).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - dir * ca).b;
      col += (hash(vUv * vec2(1920.0, 1080.0) + fract(uTime) * 91.0) - 0.5) * uGrain;
      col *= 1.0 - smoothstep(0.25, 0.95, dist * 1.9) * 0.55;
      col *= (1.0 - iris) * smoothstep(0.0, 0.18, uIntro);
      gl_FragColor = vec4(col, 1.0);
    }
  `};class ji{constructor(e,t,n,s={}){var a,l,f;this.canvas=e,this.scrollArea=t,this.getProgress=n,this.options=s,this.projects=(a=s.projects)!=null&&a.length?s.projects:Mi;const o=this.projects.map(c=>c.progress).sort((c,m)=>c-m);let i=.5;for(let c=1;c<o.length;c+=1)i=Math.min(i,o[c]-o[c-1]);this.span=Math.max(.05,Math.min(.26,i*.62)),this.disposed=!1,this.progress=ct((n==null?void 0:n())??0),this.velocity=0,this.pulse=0,this.intro=0,this.time=0,this.mouse=new we,this.mouseSmooth=new we,this.hoverIndex=-1,this.focusIndex=-1,this.cards=[],this.textures=[],this._panelArts=[],this._reels=[],this._tmpA=new re,this._tmpB=new re,this._tmpC=new re,this._target=new re,this._baseBg=new U(264720),this._tint=new U(264720),this._inkMouse=new we,this._inkPrev=new we,this._inkVel=new we,this._trailOn={value:0},this._trailU=Array.from({length:Bt},()=>new re),this._trail=[],this._trailPtr=new we,this._trailHeld=!1,this._ptrLive=!1,this._inkBuildTask=null,this._reelWarmTask=null,this.reducedMotionQuery=(l=window.matchMedia)==null?void 0:l.call(window,"(prefers-reduced-motion: reduce)"),this.reduced=!!((f=this.reducedMotionQuery)!=null&&f.matches),this.compact=window.innerWidth<768,this._animate=this._animate.bind(this),this._resize=this._resize.bind(this),this._onPointerMove=this._onPointerMove.bind(this),this._onClick=this._onClick.bind(this),this._onMotionChange=c=>{this.reduced=c.matches},this._onVisibility=()=>{this._lastFrameTime=performance.now()},this._init()}_cursorTarget(){return this.scrollArea||this.canvas}_init(){var s,o;const e=this.canvas.parentElement.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,this.compact?1.25:1.75);this.renderer=new Va({canvas:this.canvas,antialias:!1,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(t),this.renderer.setSize(e.width,e.height,!1),this.renderer.outputColorSpace=De,this.renderer.toneMapping=aa,this.renderer.toneMappingExposure=1,this.scene=new Je,this.scene.background=new U(264720),this.scene.fog=new sa(264720,.0105);const n=new ca(this.renderer);this.envTarget=n.fromScene(_i(),.02),this.scene.environment=this.envTarget.texture,"environmentIntensity"in this.scene&&(this.scene.environmentIntensity=.5),n.dispose(),this.camera=new Vt(45,e.width/e.height,.1,220),this.camera.position.set(0,12,25),this.scene.add(new na(6261416,528406,.5)),this.lightA=new io(7314639,165,46,2),this.lightB=new io(8373455,140,46,2),this.lightC=new io(16766883,95,40,2),this.scene.add(this.lightA,this.lightB,this.lightC),this._buildHero(),this._buildCards(),this._loadPanelFonts(),this._buildParticles(),this._buildShed(),this._buildComposer(e),this._warmQueue=[()=>this._warmShaders()],this._warmNext=()=>{if(this.disposed)return;const i=this._warmQueue.shift();if(!i)return;let a;try{a=i()}catch{a=null}Promise.resolve(a).catch(()=>{}).then(()=>{(window.requestIdleCallback||(f=>setTimeout(f,80)))(()=>this._warmNext(),{timeout:400})})},this._warmTimers=[setTimeout(()=>this._warmNext(),600)],this.resizeObserver=new ResizeObserver(this._resize),this.resizeObserver.observe(this.canvas.parentElement),window.addEventListener("pointermove",this._onPointerMove,{passive:!0}),window.addEventListener("click",this._onClick),document.addEventListener("visibilitychange",this._onVisibility),(o=(s=this.reducedMotionQuery)==null?void 0:s.addEventListener)==null||o.call(s,"change",this._onMotionChange),this._lastFrameTime=performance.now(),this._animate()}_path(e,t=0,n=0,s=0){const o=ct(e),i=-.48+o*Math.PI*2*$o+s,a=8.5+t;return new re(Math.cos(i)*a,qo-o*Qo+n,Math.sin(i)*a)}_radial(e,t=0){const n=-.48+ct(e)*Math.PI*2*$o+t;return new re(Math.cos(n),0,Math.sin(n))}_buildHero(){const e=eo(20251),t=new st,n=jo-Et,s=(jo+Et)/2,o=this.envTarget.texture;let i=new ut(1,1,n,this.compact?56:96,this.compact?380:600,!0);const a=i.attributes.position;for(let S=0;S<a.count;S+=1){const T=a.getY(S)+s,b=Math.atan2(a.getZ(S),a.getX(S)),G=vo(T,b);a.setXYZ(S,Math.cos(b)*G+Mo(T),T,Math.sin(b)*G+bo(T))}i.deleteAttribute("uv"),i.deleteAttribute("normal"),i=xi(i,1e-4),i.computeVertexNormals(),this.heroMaterial=new Ot({color:2833230,metalness:.7,roughness:.26,clearcoat:.8,clearcoatRoughness:.2,iridescence:.85,iridescenceIOR:1.5,iridescenceThicknessRange:[220,520],envMap:o,envMapIntensity:2.8,side:it}),this.strandMaterial=this.heroMaterial,t.add(new ye(i,this.heroMaterial));const l=this.compact?3e3:7e3,f=new Float32Array(l*3),c=new Float32Array(l*3),m=new Float32Array(l),x=new Float32Array(l),p=new re,h=()=>(e()+e()+e()-1.5)*.7,M=Array.from({length:this.compact?20:44},()=>({y:Et+4+e()*(n-8),a:e()*Math.PI*2,off:.5+e()*2.4,s:.28+e()*.5,h1:Math.floor(e()*6),h2:Math.floor(e()*6)}));for(let S=0;S<l;S+=1){const T=e();let b,G,Q,se;if(T<.5){const g=M[Math.floor(e()*M.length)];b=g.y+h()*g.s*1.3,G=g.a+h()*g.s/(Nt(g.y)+g.off),Q=Math.max(vo(b,G)+.1,Nt(g.y)+g.off+h()*g.s),se=e()<.75?g.h1:g.h2}else T<.9?(b=Et+4+e()*(n-8),G=e()*Math.PI*2,Q=vo(b,G)+.02+e()*.22,se=Math.floor(e()*6)):(b=Et+4+e()*(n-8),G=e()*Math.PI*2,Q=Nt(b)+1+e()*3.8,se=Math.floor(e()*6));Q=Math.min(Q,6.2),p.set(Mo(b)+Math.cos(G)*Q,b,bo(b)+Math.sin(G)*Q),f.set([p.x,p.y,p.z],S*3);const N=Ai[se],u=.7+e()*.35;c.set([N.r*u,N.g*u,N.b*u],S*3),m[S]=(T<.5?.5:.6)+Math.pow(e(),2.8)*1.5+(e()<.04?1.4:0),x[S]=e()}const H=new Ie;H.setAttribute("position",new xe(f,3)),H.setAttribute("aColor",new xe(c,3)),H.setAttribute("aSize",new xe(m,1)),H.setAttribute("aSeed",new xe(x,1)),this.dust=new ot(H,new de({uniforms:{uTime:{value:0},uPx:{value:this.renderer.getPixelRatio()},uFade:{value:1}},vertexShader:Pi,fragmentShader:zi,transparent:!0,depthWrite:!1})),this.dust.frustumCulled=!1,t.add(this.dust);const W=this.compact?8:16;this.moteData=Array.from({length:W},()=>({f:Math.floor(e()*Ko.length),base:e()*(Jo-po),speed:.9+e()*2.1,ox:h()*.16,oy:h()*.2,oz:h()*.16}));const w=new Ie,C=new Float32Array(W*3),z=new Float32Array(W),F=new Float32Array(W);for(let S=0;S<W;S+=1){const T=ea[Math.floor(e()*ea.length)];C.set([T.r,T.g,T.b],S*3),z[S]=2.2+e()*2.6,F[S]=e()}w.setAttribute("position",new xe(new Float32Array(W*3),3)),w.setAttribute("aColor",new xe(C,3)),w.setAttribute("aSize",new xe(z,1)),w.setAttribute("aPhase",new xe(F,1)),this.motes=new ot(w,new de({uniforms:{uTime:{value:0},uPx:{value:this.renderer.getPixelRatio()},uFade:{value:1}},vertexShader:Fi,fragmentShader:ki,transparent:!0,depthWrite:!1,blending:Ce})),this.motes.frustumCulled=!1,t.add(this.motes),this._updateMotes(),this.hero=t,this.scene.add(t)}_updateMotes(){const e=this._moteTmp||(this._moteTmp=new re),t=this.motes.geometry.attributes.position,n=Jo-po;this.moteData.forEach((s,o)=>{const i=po+((s.base+this.time*s.speed)%n+n)%n;Ti(Ko[s.f],i,e),t.setXYZ(o,e.x+s.ox,i+s.oy,e.z+s.oz)}),t.needsUpdate=!0}_buildCards(){const n=new Ga,s=this.projects.length;this.glowTex=Ui(),this.textures.push(this.glowTex),this.projects.forEach((o,i)=>{const a=o.accent??Yo[i%Yo.length],l=new U(a),f=new st,c=ho+(i%2?.1:-.1),m=this._radial(o.progress,c);f.position.copy(this._path(o.progress,-2.6,2.1,c)),f.rotation.y=Math.atan2(m.x,m.z);const x=f.position.clone(),p=f.quaternion.clone();this.scene.add(f);const h=new st;f.add(h);const M=new la(mo(6.6+.34,4.125+.34,.5),{depth:.2,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:3});M.translate(0,0,-.34);const H=new ye(M,new Ot({color:l.clone().multiplyScalar(.22),transparent:!0,metalness:.75,roughness:.24,clearcoat:1,clearcoatRoughness:.1,iridescence:.5,iridescenceIOR:1.4,iridescenceThicknessRange:[100,380],envMapIntensity:1.3,fog:!1})),W={value:new we(1,1)};H.material.onBeforeCompile=g=>{g.uniforms.uTrail={value:this._trailU},g.uniforms.uAspect={value:6.6/4.125},g.uniforms.uOn=this._trailOn,g.uniforms.uFs=W,g.vertexShader=`varying vec2 vFp;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vFp = position.xy;`),g.fragmentShader=zo+`varying vec2 vFp;
uniform vec2 uFs;
`+g.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
  float fq = flowField(vFp * uFs / vec2(6.6, 4.125) + 0.5).x;
  gl_FragColor.a *= 1.0 - fq * fq * (3.0 - 2.0 * fq);`)},h.add(H);const w={h:0,s:0,l:0};l.getHSL(w,De);const C=new U().setHSL(w.h,Math.min(.9,Math.max(w.s,.78)),.34,De),z=new Ha(mo(6.6,4.125,.4)),F=z.attributes.position,S=z.attributes.uv;for(let g=0;g<F.count;g+=1)S.setXY(g,F.getX(g)/6.6+.5,F.getY(g)/4.125+.5);S.needsUpdate=!0;const T=Ei(o,i,s,a);this.textures.push(T),this._panelArts.push({tex:T,project:o,index:i,total:s,accent:a});const b={base:T,dyn:null,canvas:null,showingDyn:!1,reel:null};o.image||(b.createReel=()=>(b.reel||(b.reel=wi({renderer:this.renderer,project:o,index:i,total:s,accent:a,compact:this.compact}),this._reels.push(b.reel)),b.reel));const G=new de({uniforms:{uMap:{value:T},uAccent:{value:l.clone()},uTime:{value:0},uVel:{value:0},uHover:{value:0},uReveal:{value:0},uGlitch:{value:0},uFocus:{value:0},uDissolve:{value:0},uPart:{value:0},uTrail:{value:this._trailU},uAspect:{value:6.6/4.125},uOn:this._trailOn},vertexShader:Wi,fragmentShader:Bi,transparent:!0,fog:!1});o.image&&n.load(o.image,g=>{if(this.disposed){g.dispose();return}g.colorSpace=De,g.anisotropy=8,this.textures.push(g),b.base=g,b.showingDyn||(G.uniforms.uMap.value=g)},void 0,()=>{});const Q=new ye(z,G);Q.position.z=.02,h.add(Q);const se=mo(6.6+.12,4.125+.12,.43).getPoints().map(g=>new re(g.x,g.y,.04)),N=new $a(new Ie().setFromPoints(se),new _o({color:l.clone().multiplyScalar(2.6),transparent:!0,opacity:0,fog:!1}));h.add(N);const u=new ye(new He(6.6*2.1,4.125*2.4),new Ke({map:this.glowTex,color:a,transparent:!0,opacity:0,depthWrite:!1,blending:Ce}));u.position.z=-.7,h.add(u),this.cards.push({group:f,body:h,screen:Q,material:G,glow:u,outline:N,frame:H,frameFs:W,frameBase:H.material.color.clone(),framePlate:C,project:o,index:i,progress:o.progress,basePos:x,baseQuat:p,reveal:0,hover:0,arrived:0,focus:0,kick:0,accent:a,art:b,ptr:new we(.5,.5),ptrAmt:0})})}_buildParticles(){const e=this.compact?420:1100,t=new Float32Array(e*3),n=new Float32Array(e);for(let o=0;o<e;o+=1){const i=Math.random()*Math.PI*2,a=5+Math.pow(Math.random(),.7)*26;t[o*3]=Math.cos(i)*a,t[o*3+1]=-42+Math.random()*64,t[o*3+2]=Math.sin(i)*a,n[o]=Math.random()}const s=new Ie;s.setAttribute("position",new xe(t,3)),s.setAttribute("aSeed",new xe(n,1)),this.particleMaterial=new de({uniforms:{uTime:{value:0},uProgress:{value:0},uVel:{value:0},uPx:{value:this.renderer.getPixelRatio()},uFade:{value:1}},vertexShader:Vi,fragmentShader:Gi,transparent:!0,depthWrite:!1,blending:Ce}),this.particles=new ot(s,this.particleMaterial),this.particles.frustumCulled=!1,this.scene.add(this.particles)}_loadPanelFonts(){var e;(e=document.fonts)!=null&&e.load&&Promise.all([document.fonts.load('500 40px "Chakra Petch"'),document.fonts.load('500 20px "Chakra Petch"')]).then(()=>{if(!this.disposed)for(const t of this._panelArts)pa(t.tex.image,t.project,t.index,t.total,t.accent),t.tex.needsUpdate=!0}).catch(()=>{})}_buildInk(){const e=eo(7),t=this.compact?4200:9500,n=new Float32Array(t*2),s=new Float32Array(t),o=new Float32Array(t),i=new Float32Array(t*3);let a=0;for(let f=0;a<t&&f<t*60;f+=1){const c=e()*2-1,m=e()*2-1,x=at(.2,1,Math.hypot(c*.8,m)),p=Math.max(Math.abs(c-.05)-.46,0),h=Math.max(Math.abs(m-.03)-.62,0),M=.25+.75*at(0,.3,Math.hypot(p*.8,h)),H=Math.pow(Jt(c*1.9+3.1,m*1.9+8.2,.5),3.2)*7;e()>Math.min(1,M*(.12+.88*x)*(.08+H)+.004)||(n[a*2]=c,n[a*2+1]=m,s[a]=12+e()*10,o[a]=1.8+Math.pow(e(),2.6)*15,i[a*3]=e(),i[a*3+1]=e(),i[a*3+2]=e(),a+=1)}const l=new Ie;l.setAttribute("position",new xe(new Float32Array(t*3),3)),l.setAttribute("aNdc",new xe(n,2)),l.setAttribute("aDepth",new xe(s,1)),l.setAttribute("aSize",new xe(o,1)),l.setAttribute("aRnd",new xe(i,3)),l.setDrawRange(0,a),this.ink=new ot(l,new de({uniforms:{uTime:{value:0},uPx:{value:this.renderer.getPixelRatio()},uReveal:{value:0},uTan:{value:new we(1,1)},uMouse:{value:new we(0,0)},uMouseVel:{value:new we(0,0)},uOrigin:{value:new we(.15,0)},uColA:{value:new U(666160)},uColB:{value:new U(1002839)},uColC:{value:new U(2864580)}},vertexShader:Hi,fragmentShader:$i,transparent:!0,depthWrite:!1})),this.ink.frustumCulled=!1,this.ink.visible=!1,this.scene.add(this.ink)}_updateInk(e,t){if(!this.ink)return;const n=this.ink.material.uniforms,s=Math.tan(je.degToRad(this.camera.fov)/2),o=this.camera.aspect;this.ink.visible=t>.002,n.uTan.value.set(s*o,s),n.uTime.value=this.time,n.uReveal.value=t,n.uOrigin.value.set(this.compact?0:.4/(s*o*10),(this.compact?1.9:.1)/(s*10));const i=this.reduced?this._inkMouse:this.mouse;this._inkPrev.copy(this._inkMouse),this._inkMouse.lerp(i,1-Math.exp(-e*9));const a=(this._inkMouse.x-this._inkPrev.x)/Math.max(e,.001)*.03,l=(this._inkMouse.y-this._inkPrev.y)/Math.max(e,.001)*.03,f=Math.hypot(a,l),c=f>.25?.25/f:1;this._inkVel.lerp(new we(a*c,l*c),1-Math.exp(-e*10)),n.uMouse.value.copy(this._inkMouse),n.uMouseVel.value.copy(this._inkVel)}_warmShaders(){if(this.disposed||!this.shed)return Promise.resolve();this.shed.visible=!0;let e;try{e=this.renderer.compileAsync(this.scene,this.camera)}catch{e=Promise.resolve()}return this.shed.visible=!1,e}_buildShed(){var m;const e=eo(4409),t=6.6/(this.compact?150:230),n=0,s=Math.ceil((6.6+2*n)/t),o=Math.ceil((4.125+2*n)/t),i=s*o,a=new Float32Array(i*2),l=new Float32Array(i);let f=0;for(let x=0;x<o;x+=1)for(let p=0;p<s;p+=1){const h=(p+.5+(e()-.5)*.6)*t-n,M=(x+.5+(e()-.5)*.6)*t-n;a[f*2]=h/6.6,a[f*2+1]=M/4.125,l[f]=e(),f+=1}const c=new Ie;c.setAttribute("position",new xe(new Float32Array(i*3),3)),c.setAttribute("aUv",new xe(a,2)),c.setAttribute("aSeed",new xe(l,1)),this.shed=new ot(c,new de({uniforms:{uMap:{value:((m=this.cards[0])==null?void 0:m.material.uniforms.uMap.value)??null},uCardMat:{value:new Tt},uAccent:{value:new U},uPlate:{value:new U},uTime:{value:0},uK:{value:800},uFade:{value:0},uCell:{value:t},uTrail:{value:this._trailU},uAspect:{value:6.6/4.125},uOn:this._trailOn},vertexShader:Oi,fragmentShader:Ni,transparent:!0,depthWrite:!1})),this.shed.frustumCulled=!1,this.shed.visible=!1,this.shed.renderOrder=8,this.scene.add(this.shed)}_updateShed(e,t,n){if(!this.shed)return;const s=this._trail,o=2;if(t&&n&&t.part>.9){this._trailHeld?this._trailPtr.lerp(n,1-Math.exp(-e*10)):this._trailPtr.copy(n),this._trailHeld=!0;const l=s[s.length-1];!l||Math.hypot((this._trailPtr.x-l.x)*1.6,this._trailPtr.y-l.y)>.03?s.push({x:this._trailPtr.x,y:this._trailPtr.y,t0:this.time,born:this.time}):l.born=this.time}else this._trailHeld=!1;for(let l=s.length-1;l>=0;l-=1)this.time-s[l].born>o&&s.splice(l,1);for(;s.length>Bt;)s.shift();for(let l=0;l<Bt;l+=1){const f=s[l];if(!f){this._trailU[l].set(0,0,0);continue}const c=at(0,1,(this.time-f.t0)/.5),m=Math.pow(ct(1-(this.time-f.born)/o),1.7),x=s.length>=Bt?at(0,5,l):1;this._trailU[l].set(f.x,f.y,c*m*x)}this._trailOn.value=s.length>0?1:0;const i=!!t&&t.part>.01&&s.length>0;if(this.shed.visible=i,!i)return;t.screen.updateWorldMatrix(!0,!1);const a=this.shed.material.uniforms;a.uCardMat.value.copy(t.screen.matrixWorld),a.uMap.value=t.material.uniforms.uMap.value,a.uAccent.value.set(t.accent),a.uPlate.value.copy(t.framePlate),a.uTime.value=this.time,a.uK.value=this.renderer.domElement.height/(2*Math.tan(je.degToRad(this.camera.fov)/2)),a.uFade.value=t.part}_buildComposer(e){this.composer=new Xa(this.renderer),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e.width,e.height),this.composer.addPass(new Ka(this.scene,this.camera)),this.bloom=new Ct(new we(e.width/2,e.height/2),this.compact?.18:.26,.55,.9),this.composer.addPass(this.bloom),this.lookPass=new ha(qi),this.composer.addPass(this.lookPass),this.composer.addPass(new Ja)}_cancelIdleTask(e){Ci(this[e]),this[e]=null}_applyFocusTint(e){const t={h:0,s:0,l:0};new U(this.cards[e].accent).getHSL(t,De);const n=Math.min(.9,Math.max(t.s,.6));if(this._tint.setHSL(t.h,n*.9,.1,De),!this.ink)return;const s=this.ink.material.uniforms;s.uColA.value.setHSL(t.h,n,.13,De),s.uColB.value.setHSL(t.h,n,.3,De),s.uColC.value.setHSL(t.h,Math.min(1,n*1.1),.5,De)}_scheduleStudyInk(){this.ink||this._inkBuildTask||(this._inkBuildTask=Zo(()=>{this._inkBuildTask=null,!(this.disposed||this.focusIndex<0)&&(this._buildInk(),this._applyFocusTint(this.focusIndex))}))}_scheduleFocusedReel(e){this._cancelIdleTask("_reelWarmTask");const t=this.cards[e];!(t!=null&&t.art.createReel)||t.art.reel||(this._reelWarmTask=Zo(()=>{this._reelWarmTask=null,!(this.disposed||this.focusIndex!==e)&&t.art.createReel().warm()}))}setFocus(e){const t=Number.isInteger(e)&&e>=0&&e<this.cards.length?e:-1;t!==this.focusIndex&&(this.pulse=1),t>=0&&this._applyFocusTint(t),t>=0&&t!==this.focusIndex&&(this._ptrLive=!1),t!==this.focusIndex&&(this._trail.length=0,this._trailHeld=!1),this.focusIndex=t,t>=0?(this._scheduleStudyInk(),this._scheduleFocusedReel(t)):this._cancelIdleTask("_reelWarmTask"),this.focusIndex>=0&&(this.hoverIndex=-1,this._cursorTarget().style.cursor="")}setPanelState(e,t,n=1,s=!1){const o=this.cards[e];if(!o)return;const i=o.art;if(!t)i.showingDyn&&(i.showingDyn=!1,o.material.uniforms.uMap.value=i.base);else{if(!i.dyn){const a=document.createElement("canvas");a.width=1280,a.height=800,i.canvas=a,i.dyn=new qt(a),i.dyn.colorSpace=De,i.dyn.anisotropy=8,this.textures.push(i.dyn)}Li(i.canvas,o.project,e,this.cards.length,o.accent,t),i.dyn.needsUpdate=!0,i.showingDyn=!0,o.material.uniforms.uMap.value=i.dyn}!this.reduced&&!s&&(o.arrived=1,o.kick=n)}setHighlight(e){this.highlight=e||null}_onPointerMove(e){const t=this.canvas.getBoundingClientRect();this._pointer={x:(e.clientX-t.left)/t.width*2-1,y:-((e.clientY-t.top)/t.height*2-1)},this.mouse.set(this._pointer.x,this._pointer.y),this.focusIndex>=0&&(this._ptrLive=!0)}_pick(e){this._raycaster||(this._raycaster=new Bo),this._raycaster.setFromCamera(e,this.camera);const t=this.cards.filter(s=>s.reveal>.5).map(s=>s.screen),n=this._raycaster.intersectObjects(t,!1)[0];return n?this.cards.findIndex(s=>s.screen===n.object):-1}_onClick(e){var i,a;if(this.focusIndex>=0||(a=(i=e.target)==null?void 0:i.closest)!=null&&a.call(i,"button, a, [data-wx-ui]"))return;const t=this.canvas.getBoundingClientRect(),n={x:(e.clientX-t.left)/t.width*2-1,y:-((e.clientY-t.top)/t.height*2-1)},s=this._pick(n);if(s<0)return;const o=this.cards[s].project;this.options.onSelect?this.options.onSelect(o,s):o.href&&window.open(o.href,"_blank","noopener")}_updateHover(){if(this.focusIndex>=0||!this._pointer){this.hoverIndex!==-1&&(this.hoverIndex=-1,this._cursorTarget().style.cursor="");return}const e=this._pick(this._pointer);e!==this.hoverIndex&&(this.hoverIndex=e,this._cursorTarget().style.cursor=e>=0?"pointer":"")}_resize(){if(!this.renderer||this.disposed)return;const e=this.canvas.parentElement.getBoundingClientRect();e.width<=0||e.height<=0||(this.compact=window.innerWidth<768,this.camera.aspect=e.width/e.height,this.camera.updateProjectionMatrix(),this.renderer.setSize(e.width,e.height,!1),this.composer.setSize(e.width,e.height),this.bloom.setSize(e.width/2,e.height/2),this._applyQuality())}_animate(){if(this.disposed)return;this.frameId=requestAnimationFrame(this._animate);const e=performance.now(),t=Math.min((e-this._lastFrameTime)/1e3,.05);this._lastFrameTime=e,this.reduced||(this.time+=t);const n=ct(this.getProgress()),s=this.progress;this.progress+=(n-s)*(this.reduced?1:1-Math.exp(-t*6.5));const o=t>0?Math.abs(this.progress-s)/t:0;this.intro=this.reduced?1:Math.min(1,this.intro+t/yi);const i=1-Math.pow(1-this.intro,3);this.pulse*=Math.exp(-t*2.6);const a=this.reduced?0:Math.min(o*5+this.pulse*.9+(1-i)*.9,1.5);this.velocity+=(a-this.velocity)*(1-Math.exp(-t*9));const l=this.reduced?new we:this.mouse;this.mouseSmooth.lerp(l,1-Math.exp(-t*7));const f=this.progress,c=this._radial(f,ho),m=new re(-c.z,0,c.x),x=this._path(f,9.2+1.8*at(0,.2,f),7,ho);x.addScaledVector(m,this.mouseSmooth.x*1.5),x.y+=this.mouseSmooth.y*.9;const p=new re(0,qo-f*Qo,0);p.addScaledVector(m,-this.mouseSmooth.x*.5),i<1&&(x.addScaledVector(c,(1-i)*15),x.y+=(1-i)*9);const h=45+(1-i)*20;Math.abs(this.camera.fov-h)>.01&&(this.camera.fov=h,this.camera.updateProjectionMatrix()),this.camera.position.copy(x),this.camera.lookAt(p),this.lightA.position.copy(p).addScaledVector(c,8).addScaledVector(m,6).add(new re(0,4,0)),this.lightB.position.copy(p).addScaledVector(c,8).addScaledVector(m,-6).add(new re(0,-2,0)),this.lightC.position.copy(p).addScaledVector(c,-7).addScaledVector(m,3).add(new re(0,3,0));const M=this.reduced?0:Math.sin(this.time*.8)*10;this.lightA.intensity=165+M,this.lightB.intensity=140-M,this.lightC.intensity=95+M*.6,this._updateHover();const H=this._tmpA.set(0,0,-1).applyQuaternion(this.camera.quaternion),W=this._tmpB.set(1,0,0).applyQuaternion(this.camera.quaternion),w=this._tmpC.set(0,1,0).applyQuaternion(this.camera.quaternion);this._target.copy(this.camera.position).addScaledVector(H,10).addScaledVector(W,this.compact?0:.4).addScaledVector(w,this.compact?1.9:.1);const C=this.cards.reduce((u,g)=>Math.max(u,g.focus),0),z=1-C,F=at(0,1,C);this.scene.background.copy(this._baseBg).lerp(this._tint,F),this.scene.fog.color.copy(this.scene.background),this.scene.fog.density=je.lerp(.0105,.1,F);const S=F>.985;this.hero.visible=!S;const T=1-F;this.particles.visible=T>.01,this.dust.material.uniforms.uFade.value=T,this.motes.material.uniforms.uFade.value=T,this.particleMaterial.uniforms.uFade.value=T;const b=1-Math.exp(-t*(this.reduced?40:7.5)),G=this.focusIndex>=0?this.cards[this.focusIndex]:null;let Q=null;if(G&&this._pointer&&this._ptrLive&&!this.reduced){this._raycaster||(this._raycaster=new Bo),this._raycaster.setFromCamera(this._pointer,this.camera),G.screen.updateWorldMatrix(!0,!1);const u=(this._invCard||(this._invCard=new Tt)).copy(G.screen.matrixWorld).invert(),g=this._rayO||(this._rayO=new re),A=this._rayD||(this._rayD=new re);if(g.copy(this._raycaster.ray.origin).applyMatrix4(u),A.copy(this._raycaster.ray.direction).transformDirection(u),Math.abs(A.z)>1e-4){const d=-g.z/A.z;if(d>0){const _=g.x/6.6+A.x*d/6.6+.5,y=g.y/4.125+A.y*d/4.125+.5;_>-.02&&_<1.02&&y>-.02&&y<1.02&&(Q=(this._hitUv||(this._hitUv=new we)).set(_,y))}}}this.cards.forEach(u=>{var Y;const g=Math.abs(f-u.progress);let A=at(0,1,ct((this.span-g)/(this.span*.45)));const d=this.focusIndex===u.index;u.focus+=((d?1:0)-u.focus)*b;const _=at(0,1,u.focus),y=this.highlight&&!this.highlight.has(u.index)?.3:1;A=Math.max(A*z*y,_);const B=u.reveal<.02;u.reveal=A,u.group.visible=A>.005&&(!S||d),u.group.position.lerpVectors(u.basePos,this._target,_),u.group.quaternion.slerpQuaternions(u.baseQuat,this.camera.quaternion,_);const P=.82+.18*A;u.group.scale.setScalar(je.lerp(P,this.compact?.78:1.22,_));const q=this.cards[this.hoverIndex]===u;u.hover+=((q?1:0)-u.hover)*(1-Math.exp(-t*12));const j=Math.max(u.hover,_*.25);j>.001&&!this.reduced&&(u.group.rotateY(this.mouseSmooth.x*.12*j),u.group.rotateX(-this.mouseSmooth.y*.08*j)),u.kick*=Math.exp(-t*4),Math.abs(u.kick)>.001&&(u.group.rotateY(u.kick*.1),u.group.scale.multiplyScalar(1+Math.abs(u.kick)*.03)),B&&A>.02&&!this.reduced&&(u.arrived=1),u.arrived=Math.max(0,u.arrived-t*1.8);const Z=u.art.reel;Z&&(u===G&&_>.05?!Z.on&&!Z.ready?Z.warm():Z.on?this.reduced||(Z.setQuality(this._gov?this._gov.level:3),Z.update(Math.min(t,.05))):(Z.on=!0,Z.reset(this.reduced?2.4:0),u.material.uniforms.uMap.value=Z.texture):Z.on&&_<.02&&(Z.on=!1,u.material.uniforms.uMap.value=u.art.base));const ce=u.material.uniforms;ce.uTime.value=this.time,ce.uVel.value=this.velocity,ce.uHover.value=Math.max(u.hover,_*.5),ce.uReveal.value=A,ce.uGlitch.value=Math.max(u.arrived,u.hover*.15)*(1-.8*_),ce.uFocus.value=_;const Me=this.reduced?0:Math.sin(Math.PI*_)*.8;ce.uDissolve.value=Me,u.part=at(.78,.98,_),ce.uPart.value=u.part;const E=u.frame.material;E.opacity=ct(1-Me*1.5)*(1-u.part),u.frameFs.value.set(1+.13*_,1+.2*_),E.color.copy(u.frameBase).lerp(u.framePlate,_),E.emissive.copy(u.framePlate).multiplyScalar(.6*_),E.metalness=je.lerp(.75,.1,_),E.roughness=je.lerp(.24,.75,_),E.clearcoat=je.lerp(1,.15,_),E.envMapIntensity=je.lerp(1.3,.35,_),u.frame.scale.set(1+.13*_,1+.2*_,1),u.glow.material.opacity=A*(.2+u.hover*.14+_*.12)*(1-.8*u.part),u.outline.material.opacity=A*(.35+u.hover*.5+_*.3+((Y=this.highlight)!=null&&Y.has(u.index)?.35:0))*(1-u.part);const O=this.reduced?0:Math.sin(this.time*.6+u.index*2)*.1;u.body.position.y=O}),this._updateShed(t,G,Q),this._updateInk(t,F),this.heroMaterial.iridescenceThicknessRange=[260+Math.sin(this.time*.15)*40,760],this.hero.rotation.y=this.time*.025,this.dust.material.uniforms.uTime.value=this.time,this._updateMotes(),this.motes.material.uniforms.uTime.value=this.time,this.strandMaterial.iridescenceThicknessRange=[200+Math.sin(this.time*.12)*40,620];const se=this.particleMaterial.uniforms;se.uTime.value=this.time,se.uProgress.value=f,se.uVel.value=this.velocity;const N=this.lookPass.uniforms;N.uTime.value=this.time,N.uVel.value=this.velocity,N.uGrain.value=this.reduced?.012:.028,N.uIntro.value=i,this._governQuality(e),this.composer.render(t)}_governQuality(e){const t=this._gov||(this._gov={ema:16.7,last:e,level:3,t:0,hold:6,calm:0}),n=e-t.last;t.last=e,!(n>250)&&(t.ema+=(n-t.ema)*.06,t.t+=n/1e3,!(t.t<1.2)&&(t.t=0,t.ema>22&&t.level>0?(t.level-=1,t.calm=0,t.hold=Math.min(t.hold*1.8,60),this._applyQuality()):t.ema<18.5&&t.level<3?(t.calm+=1.2,t.calm>=t.hold&&(t.level+=1,t.calm=0,this._applyQuality())):t.ema>=18.5&&(t.calm=0)))}_applyQuality(){const e=this._gov;if(!e||!this.renderer||!this.composer)return;const n=Math.min(window.devicePixelRatio||1,this.compact?1.25:1.75)*[.55,.7,.85,1][e.level];if(Math.abs(n-this.renderer.getPixelRatio())<.01)return;const s=this.canvas.parentElement.getBoundingClientRect();this.renderer.setPixelRatio(n),this.renderer.setSize(s.width,s.height,!1),this.composer.setPixelRatio(n),this.composer.setSize(s.width,s.height),this.bloom.setSize(s.width/2,s.height/2)}dispose(){var e,t,n,s,o;this.disposed||(this.disposed=!0,cancelAnimationFrame(this.frameId),(this._warmTimers||[]).forEach(clearTimeout),this._cancelIdleTask("_inkBuildTask"),this._cancelIdleTask("_reelWarmTask"),(e=this.resizeObserver)==null||e.disconnect(),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("click",this._onClick),document.removeEventListener("visibilitychange",this._onVisibility),(n=(t=this.reducedMotionQuery)==null?void 0:t.removeEventListener)==null||n.call(t,"change",this._onMotionChange),this._cursorTarget().style.cursor="",this.scene.traverse(i=>{var a,l;(a=i.geometry)==null||a.dispose(),Array.isArray(i.material)?i.material.forEach(f=>f.dispose()):(l=i.material)==null||l.dispose()}),this.textures.forEach(i=>i.dispose()),this._reels.forEach(i=>i.dispose()),(s=this.envTarget)==null||s.dispose(),(o=this.composer)==null||o.dispose(),this.renderer.dispose())}}export{ji as WorkWorld};
