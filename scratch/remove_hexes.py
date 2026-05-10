import os
import re

mapping = {
    # Blue / Accent -> Primary
    "border-[#0B73E9]": "border-primary",
    "bg-[#0B73E9]/5": "bg-primary/5",
    "bg-[#0B73E9]/10": "bg-primary/10",
    "bg-[#0B73E9]/20": "bg-primary/20",
    "bg-[#0B73E9]": "bg-primary",
    "text-[#0B73E9]": "text-primary",

    # Grays -> Secondary / Muted
    "text-[#8F9BB3]": "text-secondary",
    "text-[#54657a]": "text-secondary",
    "bg-[#EAEAEA]": "bg-muted",
    "dark:bg-[#09090b]": "dark:bg-background",
    "dark:bg-[#1C1C1E]": "dark:bg-card",
}

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content
    for old_val, new_val in mapping.items():
        content = content.replace(old_val, new_val)

    # Special case for CourseDetailClient.tsx
    if 'CourseDetailClient.tsx' in filepath:
        content = content.replace('style={{ backgroundColor: "#FFDAD61F" }}', 'className="bg-danger/10"')

    if content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            process_file(os.path.join(root, file))
