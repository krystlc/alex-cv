
uniform float iTime;
uniform vec2 iResolution;
uniform float uScroll;
varying vec2 vUv;

mat2 rotate2D(float r) {
    return mat2(cos(r), sin(r), -sin(r), cos(r));
}

void main() {
    float zoom = 1.0 + (uScroll * 2.0); // Adjust zoom based on scroll
    vec2 uv = (vUv - 0.5) * vec2(iResolution.x / iResolution.y, 1.0);
    uv /= zoom;

    vec3 col = vec3(0);
    float t = iTime * 0.2; // Slowed down for elegance

    vec2 n = vec2(0), q;
    vec2 N = vec2(0);

    // Offset 'p' based on uScroll to simulate camera movement
    vec2 p = uv + vec2(sin(t * 0.1), uScroll * 0.5);

    float S = 10.;
    mat2 m = rotate2D(.01 + (uScroll * 1.28)); // Full 360 rotation over the scroll length

    for (float j = 1.; j <= 20.; j++) { // Reduced iterations for performance
        p *= m;
        n *= m;
        q = p * S + j + n + t;
        n += sin(q);
        N += cos(q) / S;
        S *= 1.2;
    }

    col = vec3(1.0, 2.0, 4.0) * pow((N.x + N.y + 0.2) + .005 / length(N), 2.1);
    gl_FragColor = vec4(col, 1.0);
}
