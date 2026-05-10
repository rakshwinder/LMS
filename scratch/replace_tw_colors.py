import os
import re

mapping = {
    "bg-destructive": "bg-danger",
    "text-destructive": "text-danger",
    "border-destructive": "border-danger",
    "bg-brand-red": "bg-danger",
    "text-brand-red": "text-danger",
    "bg-lilly-red": "bg-danger",
    "bg-lilly-blue": "bg-primary",
    "text-lilly-blue": "text-primary",
    "bg-dark-blue": "bg-primary",
    "text-dark-blue": "text-primary",
    "bg-medium-blue": "bg-primary",
    "text-medium-blue": "text-primary",
    "text-blue-600": "text-primary",
    "bg-blue-600": "bg-primary",
    "text-red-600": "text-danger",
    "bg-red-600": "bg-danger",
}

def replace_in_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    changed = False
    for old_val, new_val in mapping.items():
        if old_val in content:
            content = content.replace(old_val, new_val)
            changed = True
            
    if changed:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts') or file.endswith('.css'):
            replace_in_file(os.path.join(root, file))
