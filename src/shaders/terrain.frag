// Terrain Fragment Shader
// Renders terrain with Bryce-style coloring

uniform vec3 uBaseColor;
uniform vec3 uHighColor;
uniform vec3 uLowColor;
uniform float uColorBlend;

varying vec3 vPosition;
varying vec3 vNormal;
varying float vElevation;

void main() {
  // Base color based on elevation
  vec3 color = mix(uLowColor, uHighColor, vElevation);
  
  // Add some variation based on position
  float variation = sin(vPosition.x * 0.1) * sin(vPosition.z * 0.1) * 0.1;
  color += variation;
  
  // Simple lighting based on normal
  float lighting = dot(normalize(vNormal), vec3(0.5, 1.0, 0.3));
  lighting = lighting * 0.5 + 0.5; // Normalize to 0-1
  
  color *= lighting;
  
  gl_FragColor = vec4(color, 1.0);
}

