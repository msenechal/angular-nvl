import { Component, signal, OnInit, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NVL } from '@neo4j-nvl/base';
import type { Node, Relationship } from '@neo4j-nvl/base';

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [CommonModule],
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
export class TestComponent implements AfterViewInit {
  @ViewChild('nvlContainer', { static: false }) nvlContainer!: ElementRef;
  
  private nvl!: NVL;
  
  protected readonly nodes = signal<Node[]>([
    { id: "0", caption: "graphs" },
    { id: "1", caption: "test segment block" },
  ]);
  
  protected readonly relationships = signal<Relationship[]>([
    { from: "0", to: "1", id: "10", caption: "are" },
  ]);

  ngAfterViewInit(): void {
    this.initializeNVL();
  }

  private initializeNVL(): void {
    if (this.nvlContainer?.nativeElement) {
      this.nvl = new NVL(this.nvlContainer.nativeElement, this.nodes(), this.relationships(), {
        initialZoom: 3,
      });
    }
  }
}