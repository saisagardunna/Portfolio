def save_files_data(file_paths, output_file):
    with open(output_file, 'w', encoding='utf-8') as out_file:
        for path in file_paths:
            out_file.write(f"\n\n=== File: {path} ===\n")
            try:
                with open(path, 'r', encoding='utf-8') as f:
                    content = f.read()
                    out_file.write(content)
            except Exception as e:
                out_file.write(f"[Error reading file]: {e}")

if __name__ == "__main__":
    # 🔧 Replace with your actual file paths
    files = [
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\actions\profile.ts",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\actions\projects.ts",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\admin\blog\edit\page.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\admin\contact\edit\page.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\admin\dashboard\page.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\admin\profile\edit\page.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\admin\projects\edit\page.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\admin\testimonials\edit\page.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\admin\page.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\blog\[slug]\page.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\blog\page.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\contact\page.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\profile\page.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\projects\page.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\testimonials\page.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\globals.css",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\layout.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\app\page.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\components\auth-provider.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\components\blog-post-card.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\components\main-nav.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\components\project-card.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\components\site-footer.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\components\testimonial-card.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\components\theme-provider.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\components\theme-toggle.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\components\ui\button.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\components\ui\card.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\components\ui\table.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\components\ui\tabs.tsx",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\tsconfig.json",
        r"C:\Users\saisagar\Downloads\portfolio-app (1)\package.json",



        
        
        
    ]
    
    # 🔧 Output file where results will be saved
    output = r"C:\Users\saisagar\Downloads\portfolio-app (1)\output.txt"

    save_files_data(files, output)
    print(f"Data saved to {output}")