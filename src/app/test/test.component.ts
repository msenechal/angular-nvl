import { Component, ElementRef, OnInit, OnDestroy, ViewChild, signal } from '@angular/core';
import { NVL } from '@neo4j-nvl/base';
import { ClickInteraction, DragNodeInteraction, PanInteraction, ZoomInteraction } from '@neo4j-nvl/interaction-handlers';
import type { Node, Relationship, NvlOptions } from '@neo4j-nvl/base';

@Component({
  selector: 'app-test',
  standalone: true,
  template: `
    <div class="test-container">
      <h1>NVL test segment</h1>
      <div #nvlContainer class="nvl-container"></div>
    </div>
  `,
  styles: [`
    .test-container {
      padding: 20px;
      height: 100vh;
      display: flex;
      flex-direction: column;
    }
    
    .nvl-container {
      width: 100%;
      height: 75vh;
      border: 1px solid #ccc;
      border-radius: 8px;
    }
    
    h1 {
      margin-bottom: 20px;
      color: #333;
    }
  `]
})
export class TestComponent implements OnInit, OnDestroy {
  @ViewChild('nvlContainer', { static: true }) nvlContainer!: ElementRef<HTMLElement>;

  private nvl: NVL | null = null;
  private clickInteraction: ClickInteraction | null = null;
  private dragNodeInteraction: DragNodeInteraction | null = null;
  private panInteraction: PanInteraction | null = null;
  private zoomInteraction: ZoomInteraction | null = null;

  nodeCount = signal(2);
  relationshipCount = signal(1);

  ngOnInit(): void {
    this.initializeGraph();
  }

  ngOnDestroy(): void {
    this.cleanupGraph();
  }

  private initializeGraph(): void {
    const nodes: Node[] = [
      {
        id: '1',
        caption: 'graphs',
        size: 30,
        color: '#4A90E2'
      },
      {
        id: '2', 
        caption: 'test segment block',
        size: 30,
        color: '#F5A623'
      }
    ];

    const relationships: Relationship[] = [
      {
        id: '12',
        from: '1',
        to: '2',
        caption: 'are',
        color: '#666666'
      }
    ];

    const options: NvlOptions = {
      initialZoom: 1.5,
      layout: 'd3Force'
    };

    const container = this.nvlContainer.nativeElement;
    this.nvl = new NVL(container, nodes, relationships, options);

    this.setupInteractions();
  }

  private setupInteractions(): void {
    if (!this.nvl) return;

    this.clickInteraction = new ClickInteraction(this.nvl);

    this.dragNodeInteraction = new DragNodeInteraction(this.nvl);
    this.dragNodeInteraction.updateCallback('onDrag', (nodes: any) => {
      console.log('Dragged nodes:', nodes);
    });

    this.panInteraction = new PanInteraction(this.nvl);
    this.panInteraction.updateCallback('onPan', (panning: any) => {
      console.log('Panning:', panning);
    });

    this.zoomInteraction = new ZoomInteraction(this.nvl);
    this.zoomInteraction.updateCallback('onZoom', (zoomLevel: any) => {
      console.log('Zoom level:', zoomLevel);
    });
  }

  private cleanupGraph(): void {
    this.clickInteraction = null;
    this.dragNodeInteraction = null;
    this.panInteraction = null;
    this.zoomInteraction = null;
    this.nvl = null;
  }
}