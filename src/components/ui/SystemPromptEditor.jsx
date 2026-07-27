import { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Markdown } from "tiptap-markdown";
import { Bold, Italic, Heading2, List, Code } from "lucide-react";

export function SystemPromptEditor({ value, onChange, placeholder }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Markdown.configure({
        html: false, // nunca gera HTML no output, só markdown puro
      }),
    ],
    content: value || "",
    onUpdate: ({ editor }) => {
      // Pega o markdown limpo, não o HTML interno do editor
      const md = editor.storage.markdown.getMarkdown();
      onChange(md);
    },
    editorProps: {
      attributes: {
        style:
          "min-height: 112px; max-height: 400px; overflow-y: auto; padding: 8px 12px; font-size: 13px; outline: none;",
      },
    },
  });

  // Sincroniza quando `value` muda de fora (ex: ao abrir "editar bot")
  useEffect(() => {
    if (!editor) return;
    const current = editor.storage.markdown.getMarkdown();
    if (value !== current) {
      editor.commands.setContent(value || "", false);
    }
  }, [value, editor]);

  if (!editor) return null;

  const btnStyle = (active) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 26,
    height: 26,
    borderRadius: 6,
    border: "none",
    background: active ? "rgba(124,58,237,0.15)" : "transparent",
    color: active ? "#A855F7" : "var(--color-text-ghost)",
    cursor: "pointer",
    transition: "background 0.15s, color 0.15s",
  });

  const buttons = [
    {
      icon: Bold,
      title: "Negrito",
      active: editor.isActive("bold"),
      action: () => editor.chain().focus().toggleBold().run(),
    },
    {
      icon: Italic,
      title: "Itálico",
      active: editor.isActive("italic"),
      action: () => editor.chain().focus().toggleItalic().run(),
    },
    {
      icon: Heading2,
      title: "Título",
      active: editor.isActive("heading", { level: 2 }),
      action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
    },
    {
      icon: List,
      title: "Lista",
      active: editor.isActive("bulletList"),
      action: () => editor.chain().focus().toggleBulletList().run(),
    },
    {
      icon: Code,
      title: "Código",
      active: editor.isActive("code"),
      action: () => editor.chain().focus().toggleCode().run(),
    },
  ];

  return (
    <div
      style={{
        border: "1px solid var(--color-surface-border)",
        borderRadius: 8,
        overflow: "hidden",
        background: "var(--color-surface-base)",
      }}
    >
      <div
        className="flex items-center gap-0.5 px-1.5 py-1"
        style={{
          borderBottom: "1px solid var(--color-surface-border)",
          background: "var(--color-surface-raised)",
        }}
      >
        {buttons.map(({ icon: Icon, title, active, action }) => (
          <button
            key={title}
            type="button"
            title={title}
            onMouseDown={(e) => e.preventDefault()}
            onClick={action}
            style={btnStyle(active)}
            onMouseEnter={(e) => {
              if (!active)
                e.currentTarget.style.background = "rgba(124,58,237,0.1)";
            }}
            onMouseLeave={(e) => {
              if (!active) e.currentTarget.style.background = "transparent";
            }}
          >
            <Icon className="size-3.5" />
          </button>
        ))}
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
