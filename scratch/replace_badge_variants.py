import os
import re

badge_mapping = {
    'variant="red"': 'variant="danger"',
    'variant="green"': 'variant="success"',
    'variant="blue"': 'variant="primary"',
    'variant="orange"': 'variant="warning"',
    'variant="gray"': 'variant="neutral"',
}

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content
    
    # We will find all <Badge ... > and replace variants inside
    def badge_repl(match):
        badge_tag = match.group(0)
        for old_v, new_v in badge_mapping.items():
            badge_tag = badge_tag.replace(old_v, new_v)
        return badge_tag

    content = re.sub(r'<Badge[^>]*>', badge_repl, content)

    if content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            process_file(os.path.join(root, file))
