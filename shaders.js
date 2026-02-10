export const glowMaterial = new THREE.ShaderMaterial({
  uniforms: {
    color: { value: new THREE.Color(0xffd700) }
  },
  vertexShader: `
    varying vec3 vNormal;
    void main(){
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
    }
  `,
  fragmentShader: `
    varying vec3 vNormal;
    void main(){
      float glow = pow(0.6 - dot(vNormal, vec3(0,0,1.0)), 2.0);
      gl_FragColor = vec4(1.0, 0.8, 0.2, glow);
    }
  `,
  transparent: true,
  blending: THREE.AdditiveBlending
});
