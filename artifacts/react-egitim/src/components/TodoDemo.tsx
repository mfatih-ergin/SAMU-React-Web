import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, CheckCircle2, Circle, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
}

export function TodoDemo() {
  const [todos, setTodos] = useState<TodoItem[]>([
    { id: 1, text: "React temellerini öğren", completed: true },
    { id: 2, text: "Bileşen yapısını kavra", completed: false },
    { id: 3, text: "useState hook'unu kullan", completed: false }
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo: TodoItem = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false
    };

    setTodos([...todos, newTodo]);
    setInputValue("");
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <section id="demo" className="py-16 md:py-24 px-4 bg-primary/5">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Canlı Demo: State Yönetimi</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Yandaki uygulama, React'in en temel hook'u olan <code>useState</code>'i kullanarak interaktif bir görev listesi oluşturuyor. 
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-center gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary text-sm font-bold">1</span>
              Yeni eleman ekleme (Dizi state'ini güncelleme)
            </li>
            <li className="flex items-center gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary text-sm font-bold">2</span>
              Görev durumunu değiştirme (Objeleri değiştirme)
            </li>
            <li className="flex items-center gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary text-sm font-bold">3</span>
              Görev silme (Dizi filtreleme)
            </li>
          </ul>
        </div>

        <div className="flex-1 w-full max-w-md">
          <Card className="shadow-lg border-primary/20">
            <CardHeader className="bg-primary/5 pb-4 border-b">
              <CardTitle className="text-xl">Görev Listesi</CardTitle>
              <CardDescription>useState ile yönetilen dinamik liste</CardDescription>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <form onSubmit={handleAddTodo} className="flex gap-2">
                <Input 
                  placeholder="Yeni görev ekle..." 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="flex-1"
                  data-testid="input-new-todo"
                />
                <Button type="submit" size="icon" data-testid="button-add-todo">
                  <Plus className="h-4 w-4" />
                </Button>
              </form>

              <div className="space-y-2 mt-4 min-h-[200px]">
                <AnimatePresence>
                  {todos.length === 0 ? (
                    <motion.div 
                      initial={{ opacity: 0 }} 
                      animate={{ opacity: 1 }} 
                      className="text-center py-8 text-muted-foreground flex flex-col items-center gap-2"
                    >
                      <CheckCircle2 className="h-8 w-8 text-muted-foreground/50" />
                      <p>Tüm görevler tamamlandı!</p>
                    </motion.div>
                  ) : (
                    todos.map(todo => (
                      <motion.div 
                        key={todo.id}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className={`flex items-center justify-between p-3 rounded-md border ${todo.completed ? 'bg-muted/50 border-muted' : 'bg-card border-border'}`}
                        data-testid={`todo-item-${todo.id}`}
                      >
                        <div 
                          className="flex items-center gap-3 flex-1 cursor-pointer"
                          onClick={() => toggleTodo(todo.id)}
                        >
                          {todo.completed ? (
                            <CheckCircle2 className="h-5 w-5 text-primary" />
                          ) : (
                            <Circle className="h-5 w-5 text-muted-foreground" />
                          )}
                          <span className={`${todo.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                            {todo.text}
                          </span>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-muted-foreground hover:text-destructive shrink-0"
                          onClick={() => deleteTodo(todo.id)}
                          data-testid={`button-delete-${todo.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
