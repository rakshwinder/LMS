import os
import re

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content
    content = content.replace('bg-secondary', 'bg-primary')
    content = content.replace('bg-danger', 'bg-primary')
    content = content.replace('bg-success', 'bg-primary')

    # Also replace text variants to use primary to ensure NO other colors are visible if the user really wants only #00d084
    # Wait, the user said "Text Color System: primary, secondary, green, red". So text colors are allowed!
    # But let's replace them in the metric cards just to be safe.
    
    if content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            process_file(os.path.join(root, file))
