import re

filepath = 'src/components/dashboard/DashboardClient.tsx'
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace accentThemes
content = re.sub(
    r'const accentThemes = \[.*?\] as const;',
    '''const accentThemes = [
    {
      tile: "bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary",
      bar: "bg-primary",
      dot: "bg-primary",
    },
    {
      tile: "bg-secondary/10 text-secondary dark:bg-secondary/20 dark:text-secondary",
      bar: "bg-secondary",
      dot: "bg-secondary",
    },
    {
      tile: "bg-success/10 text-success dark:bg-success/20 dark:text-success",
      bar: "bg-success",
      dot: "bg-success",
    },
  ] as const;''',
    content,
    flags=re.DOTALL
)

# Replace metricCards iconSurfaceClassName
content = re.sub(
    r'"bg-\[#E7F0FF\] text-primary dark:bg-primary/20 dark:text-blue-300"',
    r'"bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary"',
    content
)
content = re.sub(
    r'"bg-\[#FFF1EA\] text-\[#C85A1D\] dark:bg-\[#7A3B12\]/30 dark:text-orange-300"',
    r'"bg-secondary/10 text-secondary dark:bg-secondary/20 dark:text-secondary"',
    content
)
content = re.sub(
    r'"bg-\[#E8F7F2\] text-\[#00986D\] dark:bg-\[#0F4A37\]/30 dark:text-emerald-300"',
    r'"bg-success/10 text-success dark:bg-success/20 dark:text-success"',
    content
)
content = re.sub(
    r'"bg-\[#FFF4E0\] text-\[#B7791F\] dark:bg-\[#5A4315\]/30 dark:text-amber-300"',
    r'"bg-danger/10 text-danger dark:bg-danger/20 dark:text-danger"',
    content
)

# Replace conic-gradient
content = content.replace(
    'conic-gradient(#00d084 ${',
    'conic-gradient(var(--primary) ${'
)
content = content.replace(
    '}deg, rgba(11, 115, 233, 0.12) 0deg)`',
    '}deg, rgba(0, 208, 132, 0.12) 0deg)`'
)

# Remove text-[#8A99B4] -> text-secondary
content = content.replace('text-[#8A99B4]', 'text-secondary')

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)
