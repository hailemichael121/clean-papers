"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Search, Edit, Trash2, Eye, Tag } from "lucide-react";
import { toast } from "@/components/ui/use-toast";

interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  category: string;
  tags: string[];
  status: "draft" | "published" | "archived";
  publishDate: Date;
  lastModified: Date;
  featuredImage?: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  postCount: number;
}

const mockPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Future of Paper Manufacturing in Ethiopia",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    excerpt:
      "Exploring sustainable paper production methods and their impact on the Ethiopian market.",
    author: "Admin",
    category: "Industry News",
    tags: ["sustainability", "manufacturing", "ethiopia"],
    status: "published",
    publishDate: new Date("2024-01-15"),
    lastModified: new Date("2024-01-15"),
    featuredImage: "/placeholder-mxjnc.png",
  },
  {
    id: "2",
    title: "Best Practices for Office Paper Management",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    excerpt: "Tips and tricks for efficient office paper usage and storage.",
    author: "Admin",
    category: "Tips & Guides",
    tags: ["office", "management", "efficiency"],
    status: "published",
    publishDate: new Date("2024-01-10"),
    lastModified: new Date("2024-01-12"),
  },
  {
    id: "3",
    title: "Art Paper Selection Guide",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    excerpt:
      "A comprehensive guide to choosing the right art paper for your creative projects.",
    author: "Admin",
    category: "Tips & Guides",
    tags: ["art", "paper", "guide"],
    status: "draft",
    publishDate: new Date("2024-01-20"),
    lastModified: new Date("2024-01-18"),
  },
];

const mockCategories: Category[] = [
  {
    id: "1",
    name: "Industry News",
    description: "Latest news and updates from the paper industry",
    postCount: 5,
  },
  {
    id: "2",
    name: "Tips & Guides",
    description: "Helpful tips and guides for paper usage",
    postCount: 8,
  },
  {
    id: "3",
    name: "Company Updates",
    description: "Updates and announcements from Clean Papers",
    postCount: 3,
  },
  {
    id: "4",
    name: "Sustainability",
    description: "Environmental and sustainability topics",
    postCount: 4,
  },
];

export default function ContentPage() {
  const [posts, setPosts] = useState<BlogPost[]>(mockPosts);
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isAddPostOpen, setIsAddPostOpen] = useState(false);
  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  const [newPost, setNewPost] = useState({
    title: "",
    content: "",
    excerpt: "",
    category: "",
    tags: "",
    status: "draft" as "draft" | "published" | "archived",
  });
  const [newCategory, setNewCategory] = useState({
    name: "",
    description: "",
  });

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || post.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddPost = () => {
    const post: BlogPost = {
      id: Date.now().toString(),
      ...newPost,
      tags: newPost.tags.split(",").map((tag) => tag.trim()),
      author: "Admin",
      publishDate: new Date(),
      lastModified: new Date(),
    };

    setPosts([...posts, post]);
    setNewPost({
      title: "",
      content: "",
      excerpt: "",
      category: "",
      tags: "",
      status: "draft",
    });
    setIsAddPostOpen(false);

    toast({
      title: "Post Created",
      description: `${post.title} has been created successfully.`,
    });
  };

  const handleAddCategory = () => {
    const category: Category = {
      id: Date.now().toString(),
      ...newCategory,
      postCount: 0,
    };

    setCategories([...categories, category]);
    setNewCategory({ name: "", description: "" });
    setIsAddCategoryOpen(false);

    toast({
      title: "Category Created",
      description: `${category.name} has been created successfully.`,
    });
  };

  const handleDeletePost = (postId: string) => {
    setPosts(posts.filter((p) => p.id !== postId));
    toast({
      title: "Post Deleted",
      description: "Post has been deleted successfully.",
    });
  };

  const handleDeleteCategory = (categoryId: string) => {
    setCategories(categories.filter((c) => c.id !== categoryId));
    toast({
      title: "Category Deleted",
      description: "Category has been deleted successfully.",
    });
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "published":
        return "default";
      case "draft":
        return "secondary";
      case "archived":
        return "outline";
      default:
        return "secondary";
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            Content Management
          </h2>
          <p className="text-muted-foreground">
            Manage your website content, blog posts, and categories.
          </p>
        </div>
      </div>

      <Tabs defaultValue="posts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="posts">Blog Posts</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="media">Media Library</TabsTrigger>
        </TabsList>

        <TabsContent value="posts" className="space-y-4">
          {/* Posts Header */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold">Blog Posts</h3>
              <p className="text-muted-foreground">
                Create and manage your blog content.
              </p>
            </div>
            <Dialog open={isAddPostOpen} onOpenChange={setIsAddPostOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  New Post
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Create New Post</DialogTitle>
                  <DialogDescription>
                    Add a new blog post to your website.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="title" className="text-right">
                      Title
                    </Label>
                    <Input
                      id="title"
                      value={newPost.title}
                      onChange={(e) =>
                        setNewPost({ ...newPost, title: e.target.value })
                      }
                      className="col-span-3"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="excerpt" className="text-right">
                      Excerpt
                    </Label>
                    <Textarea
                      id="excerpt"
                      value={newPost.excerpt}
                      onChange={(e) =>
                        setNewPost({ ...newPost, excerpt: e.target.value })
                      }
                      className="col-span-3"
                      rows={2}
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="content" className="text-right">
                      Content
                    </Label>
                    <Textarea
                      id="content"
                      value={newPost.content}
                      onChange={(e) =>
                        setNewPost({ ...newPost, content: e.target.value })
                      }
                      className="col-span-3"
                      rows={6}
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="category" className="text-right">
                      Category
                    </Label>
                    <Select
                      value={newPost.category}
                      onValueChange={(value) =>
                        setNewPost({ ...newPost, category: value })
                      }
                    >
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.name}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="tags" className="text-right">
                      Tags
                    </Label>
                    <Input
                      id="tags"
                      value={newPost.tags}
                      onChange={(e) =>
                        setNewPost({ ...newPost, tags: e.target.value })
                      }
                      placeholder="tag1, tag2, tag3"
                      className="col-span-3"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="status" className="text-right">
                      Status
                    </Label>
                    <Select
                      value={newPost.status}
                      onValueChange={(value: "draft" | "published") =>
                        setNewPost({ ...newPost, status: value })
                      }
                    >
                      <SelectTrigger className="col-span-3">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="draft">Draft</SelectItem>
                        <SelectItem value="published">Published</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleAddPost}>Create Post</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Posts Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Post Filters</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search posts..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8"
                    />
                  </div>
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Posts Table */}
          <Card>
            <CardHeader>
              <CardTitle>Posts ({filteredPosts.length})</CardTitle>
              <CardDescription>
                Manage your blog posts and articles.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Published</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPosts.map((post) => (
                    <TableRow key={post.id}>
                      <TableCell className="font-medium">
                        <div>
                          <div className="font-medium">{post.title}</div>
                          <div className="text-sm text-muted-foreground">
                            {post.excerpt.substring(0, 60)}...
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{post.category}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(post.status)}>
                          {post.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{post.author}</TableCell>
                      <TableCell>
                        {post.publishDate.toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeletePost(post.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-4">
          {/* Categories Header */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold">Categories</h3>
              <p className="text-muted-foreground">
                Organize your content with categories.
              </p>
            </div>
            <Dialog
              open={isAddCategoryOpen}
              onOpenChange={setIsAddCategoryOpen}
            >
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  New Category
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Create New Category</DialogTitle>
                  <DialogDescription>
                    Add a new category for organizing your content.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="cat-name" className="text-right">
                      Name
                    </Label>
                    <Input
                      id="cat-name"
                      value={newCategory.name}
                      onChange={(e) =>
                        setNewCategory({ ...newCategory, name: e.target.value })
                      }
                      className="col-span-3"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="cat-desc" className="text-right">
                      Description
                    </Label>
                    <Textarea
                      id="cat-desc"
                      value={newCategory.description}
                      onChange={(e) =>
                        setNewCategory({
                          ...newCategory,
                          description: e.target.value,
                        })
                      }
                      className="col-span-3"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleAddCategory}>Create Category</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Categories Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Card key={category.id}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {category.name}
                  </CardTitle>
                  <Tag className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{category.postCount}</div>
                  <p className="text-xs text-muted-foreground mb-4">
                    {category.description}
                  </p>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteCategory(category.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="media" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold">Media Library</h3>
              <p className="text-muted-foreground">
                Manage your images and media files.
              </p>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Upload Media
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Media Files</CardTitle>
              <CardDescription>
                Your uploaded images and media files.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="relative group">
                    <img
                      src={`/placeholder-${
                        i % 3 === 0 ? "mxjnc" : i % 2 === 0 ? "ue4mc" : "b89nv"
                      }.png`}
                      alt={`Media ${i}`}
                      className="w-full h-24 object-cover rounded-md"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity rounded-md flex items-center justify-center">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4 text-white" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
