import os
import re

mapping = {
    r'\b(bg|text|border|ring)-(blue|indigo|purple)-[1-9]00(?:/[0-9]+)?\b': r'\g<1>-primary',
    r'\b(bg|text|border|ring)-(red|rose|pink)-[1-9]00(?:/[0-9]+)?\b': r'\g<1>-danger',
    r'\b(bg|text|border|ring)-(green|emerald|teal)-[1-9]00(?:/[0-9]+)?\b': r'\g<1>-success',
    r'\b(bg|text|border|ring)-(orange|amber|yellow)-[1-9]00(?:/[0-9]+)?\b': r'\g<1>-secondary',
}

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content
    for pattern, replacement in mapping.items():
        content = re.sub(pattern, replacement, content)

    if content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            process_file(os.path.join(root, file))
