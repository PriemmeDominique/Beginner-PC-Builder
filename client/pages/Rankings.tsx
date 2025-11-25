import Layout from "@/components/Layout";

export default function Rankings() {
  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Yearly CPU-GPU Rankings
          </h1>
          <p className="text-muted-foreground text-lg">
            Overall best CPU-GPU combinations for the year in ranked order.
          </p>
        </div>

        <div className="bg-card border border-border rounded-lg p-8 sm:p-12">
          <div className="text-center space-y-4">
            <div className="text-6xl mb-4">🏆</div>
            <h2 className="text-2xl font-bold text-foreground">
              Rankings Coming Soon
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              This page will feature the top 20-50 CPU-GPU combinations ranked by overall performance and value.
            </p>
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Feel free to explore the <span className="text-primary font-semibold">Personalized Recommendations</span> or <span className="text-primary font-semibold">Extensive Search</span> in the meantime!
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
