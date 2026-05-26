// Mostrar body cuando Tailwind esté listo
document.addEventListener('DOMContentLoaded', function() {
    document.body.classList.add('loaded');
});

// Configuración de Tailwind CSS
tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            "colors": {
                "surface-container": "#edeeef",
                "error-container": "#ffdad6",
                "error": "#ba1a1a",
                "deep-maroon": "#5F1B2D",
                "on-primary-fixed": "#3e0215",
                "inverse-on-surface": "#f0f1f2",
                "surface-bright": "#f8f9fa",
                "on-secondary": "#ffffff",
                "on-tertiary-fixed-variant": "#861e34",
                "inverse-primary": "#ffb2bf",
                "on-error": "#ffffff",
                "on-background": "#191c1d",
                "on-tertiary-container": "#f57285",
                "secondary": "#7b5729",
                "vibrant-maroon": "#AF1731",
                "on-secondary-fixed-variant": "#604013",
                "on-secondary-fixed": "#2a1700",
                "on-primary-container": "#de8193",
                "primary-container": "#5f1b2d",
                "primary-fixed-dim": "#ffb2bf",
                "tertiary": "#460012",
                "background": "#f8f9fa",
                "surface-dim": "#d9dadb",
                "on-secondary-container": "#785426",
                "secondary-fixed": "#ffddb7",
                "surface-container-highest": "#e1e3e4",
                "primary-fixed": "#ffd9de",
                "secondary-container": "#fdcc93",
                "on-surface-variant": "#534245",
                "secondary-fixed-dim": "#eebe86",
                "on-tertiary": "#ffffff",
                "surface-container-lowest": "#ffffff",
                "inverse-surface": "#2e3132",
                "surface-container-low": "#f3f4f5",
                "surface": "#f8f9fa",
                "on-primary": "#ffffff",
                "tertiary-fixed": "#ffdadc",
                "outline": "#867275",
                "surface-gray": "#E9ECEF",
                "on-primary-fixed-variant": "#772e3f",
                "antique-gold": "#C79B66",
                "surface-variant": "#e1e3e4",
                "surface-container-high": "#e7e8e9",
                "on-tertiary-fixed": "#400010",
                "primary": "#430419",
                "on-error-container": "#93000a",
                "surface-tint": "#944556",
                "tertiary-container": "#6b0622",
                "tertiary-fixed-dim": "#ffb2b9",
                "soft-gold": "#E2BE96",
                "on-surface": "#191c1d",
                "outline-variant": "#d9c1c3",
                "text-main": "#212529"
            },
            "borderRadius": {
                "DEFAULT": "0.125rem",
                "lg": "0.25rem",
                "xl": "0.5rem",
                "full": "0.75rem"
            },
            "spacing": {
                "base": "8px",
                "section-padding": "80px",
                "container-max": "1280px",
                "margin-mobile": "20px",
                "margin-desktop": "64px",
                "gutter": "24px"
            },
            "fontFamily": {
                "caption": [
                    "Public Sans"
                ],
                "headline-lg-mobile": [
                    "Public Sans"
                ],
                "body-lg": [
                    "Public Sans"
                ],
                "display-lg": [
                    "Public Sans"
                ],
                "label-md": [
                    "Public Sans"
                ],
                "headline-md": [
                    "Public Sans"
                ],
                "headline-lg": [
                    "Public Sans"
                ],
                "body-md": [
                    "Public Sans"
                ]
            },
            "fontSize": {
                "caption": [
                    "12px",
                    {
                        "lineHeight": "16px",
                        "fontWeight": "400"
                    }
                ],
                "headline-lg-mobile": [
                    "24px",
                    {
                        "lineHeight": "32px",
                        "fontWeight": "700"
                    }
                ],
                "body-lg": [
                    "18px",
                    {
                        "lineHeight": "28px",
                        "fontWeight": "400"
                    }
                ],
                "display-lg": [
                    "48px",
                    {
                        "lineHeight": "56px",
                        "letterSpacing": "-0.02em",
                        "fontWeight": "700"
                    }
                ],
                "label-md": [
                    "14px",
                    {
                        "lineHeight": "20px",
                        "letterSpacing": "0.05em",
                        "fontWeight": "600"
                    }
                ],
                "headline-md": [
                    "24px",
                    {
                        "lineHeight": "32px",
                        "fontWeight": "600"
                    }
                ],
                "headline-lg": [
                    "32px",
                    {
                        "lineHeight": "40px",
                        "fontWeight": "700"
                    }
                ],
                "body-md": [
                    "16px",
                    {
                        "lineHeight": "24px",
                        "fontWeight": "400"
                    }
                ]
            }
        },
    },
}
