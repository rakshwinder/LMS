import os
import re

mapping = {
    "tertiary": "secondary",
    "body": "primary",
    "muted": "secondary",
    "accent": "primary",
    "link": "primary",
    "error": "red",
    "success-dark": "green",
    "success": "green",
    "white": "primary",
    "critical": "red",
    "warning": "red",
    "neutral-dark": "primary",
    "neutral": "secondary",
    "brand": "primary",
    "black": "primary",
    "inherit": "primary"
}

def replace_in_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    changed = False
    for old_color, new_color in mapping.items():
        pattern1 = f'color="{old_color}"'
        pattern2 = f"color='{old_color}'"
        if pattern1 in content:
            content = content.replace(pattern1, f'color="{new_color}"')
            changed = True
        if pattern2 in content:
            content = content.replace(pattern2, f"color='{new_color}'")
            changed = True
            
    if changed:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            replace_in_file(os.path.join(root, file))
