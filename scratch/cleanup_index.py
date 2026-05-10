import os

filepath = 'src/components/ui/index.tsx'
with open(filepath, 'rb') as f:
    content = f.read().decode('utf-8', 'ignore')

# Remove the weird export string
cleaned = []
for line in content.split('\n'):
    if 'e x p o r t' in line or '\x00' in line:
        continue
    cleaned.append(line)

final_content = '\n'.join(cleaned).strip() + '\nexport * from "./StatusPercentage";\n'

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(final_content)
